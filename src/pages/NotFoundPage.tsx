import { Compass } from 'lucide-react'
import { ActionLink } from '../components/ui'
export default function NotFoundPage() {
  return (
    <main className="not-found">
      <Compass size={45} strokeWidth={1.2} />
      <h1>Bu sayfa yolculuğun dışında kalmış.</h1>
      <p>Başlangıca dönüp kendine yeniden bir alan açabilirsin.</p>
      <ActionLink to="/">Karşılama sayfasına dön</ActionLink>
    </main>
  )
}
