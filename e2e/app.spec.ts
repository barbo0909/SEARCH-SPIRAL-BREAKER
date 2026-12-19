import { test, expect } from '@playwright/test'
import type { Page } from '@playwright/test'

async function onboard(page: Page, mode: 'demo' | 'personal', persistent = false) {
  await page.goto('/')
  await page
    .getByRole('button', {
      name: mode === 'demo' ? 'Demoyu Deneyimle' : 'Kişisel kullanıma başla',
      exact: false,
    })
    .first()
    .click()
  for (let i = 0; i < 4; i++) {
    if (i === 3 && mode === 'personal' && persistent)
      await page.getByRole('radio', { name: /Bu tarayıcıda sakla/ }).check()
    await page.getByRole('button', { name: 'Devam et', exact: false }).click()
  }
  await page.getByRole('button', { name: 'Programa başla' }).click()
  await expect(page.getByRole('heading', { name: 'Yeniden merhaba.' })).toBeVisible()
}
async function practice(page: Page) {
  await page.goto('/app/egzersiz')
  await page.getByRole('radio', { name: 'Kurgu senaryoyla pratik yapıyorum.', exact: true }).check()
  await page.getByRole('button', { name: 'Devam et' }).click()
  await page.getByRole('button', { name: 'Başlat', exact: true }).click()
  await page.getByRole('button', { name: 'Durdur', exact: true }).click()
  await page.getByRole('button', { name: 'Atla', exact: true }).click()
  for (let i = 0; i < 4; i++) await page.locator(`input[name="reflection-${i}"]`).first().check()
  await page.getByRole('button', { name: 'Devam et' }).click()
  await page
    .getByRole('radio', { name: 'Gerekliyse bir sağlık profesyoneline danışacağım.', exact: true })
    .check()
  await page.getByRole('button', { name: 'Egzersizi tamamla' }).click()
  await expect(page.getByRole('heading', { name: 'Kendine alan açtın.' })).toBeVisible()
}
async function points(page: Page) {
  return page.evaluate(() =>
    JSON.parse(localStorage.getItem('ssb:v1:demo')!).rewards.reduce(
      (a: number, r: { points: number }) => a + r.points,
      0,
    ),
  )
}
async function noOverflow(page: Page) {
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth),
  ).toBeTruthy()
}

test('demo akışı, haftalar, zamanlayıcı, puan kotası, yenileme ve tüm menüler', async ({
  page,
}, testInfo) => {
  const errors: string[] = []
  page.on('pageerror', (e) => errors.push(e.message))
  await onboard(page, 'demo')
  await noOverflow(page)
  await page.screenshot({
    path: `artifacts/dashboard-${testInfo.project.name}.png`,
    fullPage: true,
  })
  for (const week of [1, 2, 3, 4]) {
    await page.goto(`/app/program/${week}`)
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    await noOverflow(page)
  }
  await page.goto('/app/ayarlar')
  await page.getByRole('button', { name: 'Katılımı sıfırla' }).click()
  await page.getByRole('button', { name: 'Evet, sıfırla' }).click()
  expect(await points(page)).toBe(0)
  await practice(page)
  expect(await points(page)).toBe(5)
  await practice(page)
  expect(await points(page)).toBe(10)
  await practice(page)
  expect(await points(page)).toBe(10)
  await page.goto('/app/program/4#gorev')
  await expect(page.locator('form select')).toHaveCount(3)
  for (const select of await page.locator('form select').all())
    await select.selectOption({ index: 1 })
  await page.getByRole('button', { name: 'Planımı kaydet' }).click()
  expect(await points(page)).toBe(15)
  await page.getByRole('button', { name: 'Yanıtları güncelle' }).click()
  expect(await points(page)).toBe(15)
  await page.goto('/app/program/4#degerlendirme')
  for (let i = 0; i < 4; i++) await page.locator(`input[name="weekly-${i}"]`).first().check()
  await page.getByRole('button', { name: 'Değerlendirmeyi kaydet' }).click()
  expect(await points(page)).toBe(20)
  await page.reload()
  await page.getByRole('button', { name: 'Yanıtları güncelle' }).click()
  expect(await points(page)).toBe(20)
  for (const route of [
    '/app',
    '/app/program',
    '/app/gunluk',
    '/app/ilerlemem',
    '/app/bilgi',
    '/app/degerlendirme/baslangic',
    '/app/degerlendirme/bitis',
    '/app/ayarlar',
  ]) {
    await page.goto(route)
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    await noOverflow(page)
  }
  await page.goto('/app/bilgi')
  await page.getByRole('searchbox').fill('Bilişsel')
  await expect(
    page.getByRole('heading', { name: 'Bilişsel Yük Kuramı', exact: true }),
  ).toBeVisible()
  expect(errors).toEqual([])
})

test('kişisel boş durum, günlük CRUD, kalıcılık, mod ayrımı, veri silme', async ({
  page,
}, testInfo) => {
  await onboard(page, 'personal', true)
  await expect(
    page.getByRole('heading', { name: 'Burada zamanla bir hikâye oluşacak.' }),
  ).toBeVisible()
  await page.goto('/app/program/4')
  await expect(
    page.getByRole('heading', { name: 'Bu hafta zamanı geldiğinde açılacak.' }),
  ).toBeVisible()
  await page.goto('/app/gunluk')
  await page.getByRole('button', { name: 'Günlük kayıt ekle' }).click()
  await page.getByLabel(/Toplam araştırma süresi/).fill('25')
  await page.getByLabel(/Aynı konuda tekrar arama/).fill('2')
  await page.getByRole('button', { name: 'Kaydı kaydet' }).click()
  await expect(page.getByRole('cell', { name: '25 dk', exact: true })).toBeVisible()
  await page.reload()
  await expect(page.getByRole('cell', { name: '25 dk', exact: true })).toBeVisible()
  await page.getByRole('button', { name: /kaydını düzenle/ }).click()
  await page.getByLabel(/Toplam araştırma süresi/).fill('30')
  await page.getByRole('button', { name: 'Kaydı kaydet' }).click()
  await expect(page.getByRole('cell', { name: '30 dk', exact: true })).toBeVisible()
  await page.screenshot({ path: `artifacts/daily-${testInfo.project.name}.png`, fullPage: true })
  await noOverflow(page)
  await page.goto('/app/ayarlar')
  await page.getByRole('button', { name: 'Karşılama sayfasına dön' }).click()
  await onboard(page, 'demo')
  const separated = await page.evaluate(() => ({
    demo: JSON.parse(localStorage.getItem('ssb:v1:demo')!).logs.length,
    personal: JSON.parse(localStorage.getItem('ssb:v1:personal')!).logs.length,
  }))
  expect(separated).toEqual({ demo: 19, personal: 1 })
  await page.goto('/app/ayarlar')
  await page.getByRole('button', { name: 'Karşılama sayfasına dön' }).click()
  await page.getByRole('button', { name: 'Kişisel kullanıma başla' }).click()
  await expect(page.getByRole('heading', { name: 'Yeniden merhaba.' })).toBeVisible()
  await page.goto('/app/gunluk')
  await page.getByRole('button', { name: /kaydını sil/ }).click()
  await page.getByRole('button', { name: 'Kaydı sil', exact: true }).click()
  await expect(page.getByText('İlk kaydın için buradayız.')).toBeVisible()
  await page.goto('/app/ayarlar')
  await page.getByRole('button', { name: 'Tüm yerel verilerimi sil', exact: true }).click()
  await page.getByRole('button', { name: 'Evet, tümünü sil' }).click()
  await expect(page).toHaveURL('/')
  expect(
    await page.evaluate(() => Object.keys(localStorage).filter((k) => k.startsWith('ssb:'))),
  ).toEqual([])
})

test('mobil menüler, klavye erişimi, karşılama ve grafik taşmaları', async ({ page }, testInfo) => {
  await page.goto('/')
  await noOverflow(page)
  await page.screenshot({ path: `artifacts/landing-${testInfo.project.name}.png`, fullPage: true })
  await page.keyboard.press('Tab')
  await expect(page.getByRole('link', { name: 'İçeriğe geç' })).toBeFocused()
  await onboard(page, 'demo')
  if (testInfo.project.name === 'mobile') {
    await page
      .getByRole('navigation', { name: 'Mobil ana menü' })
      .getByRole('link', { name: 'Günlük', exact: true })
      .click()
    await expect(page).toHaveURL('/app/gunluk')
    await page.getByRole('button', { name: 'Diğer menüler' }).click()
    await page
      .getByRole('navigation', { name: 'Diğer menüler' })
      .getByRole('link', { name: 'Ayarlar' })
      .click()
    await expect(page).toHaveURL('/app/ayarlar')
  }
  await page.goto('/app/ilerlemem')
  await expect(page.getByRole('heading', { name: 'İlerlemene bir bakış.' })).toBeVisible()
  await noOverflow(page)
  await page.getByRole('button', { name: 'Veri tablosu' }).first().click()
  await expect(page.getByRole('table')).toBeVisible()
  await page.screenshot({
    path: `artifacts/analytics-${testInfo.project.name}.png`,
    fullPage: true,
  })
})
