import { lazy, Suspense, useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { AppProvider } from './hooks/useApp'
import { AppLayout } from './layouts/AppLayout'
import LandingPage from './pages/LandingPage'
import OnboardingPage from './features/onboarding/OnboardingPage'
import NotFoundPage from './pages/NotFoundPage'

const DashboardPage = lazy(() => import('./features/dashboard/DashboardPage'))
const ProgramPage = lazy(() => import('./features/weekly-program/ProgramPage'))
const WeekPage = lazy(() => import('./features/weekly-program/WeekPage'))
const DailyLogPage = lazy(() => import('./features/daily-log/DailyLogPage'))
const AnalyticsPage = lazy(() => import('./features/analytics/AnalyticsPage'))
const InterventionPage = lazy(() => import('./features/intervention/InterventionPage'))
const AssessmentPage = lazy(() => import('./features/assessments/AssessmentPage'))
const KnowledgePage = lazy(() => import('./pages/KnowledgePage'))
const SettingsPage = lazy(() => import('./pages/SettingsPage'))

function RouteAnnouncer() {
  const location = useLocation()
  useEffect(() => {
    const timer = setTimeout(() => {
      const heading = document.querySelector('h1')
      document.title = heading
        ? `${heading.textContent} · Search Spiral Breaker`
        : 'Search Spiral Breaker'
      if (!location.hash) {
        window.scrollTo(0, 0)
        heading?.focus({ preventScroll: true })
      }
    }, 150)
    return () => clearTimeout(timer)
  }, [location.pathname, location.hash])
  return null
}
export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <RouteAnnouncer />
        <Suspense
          fallback={
            <div className="loading-state" role="status">
              Alanını hazırlıyoruz…
            </div>
          }
        >
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/basla" element={<OnboardingPage />} />
            <Route path="/app" element={<AppLayout />}>
              <Route index element={<DashboardPage />} />
              <Route path="program" element={<ProgramPage />} />
              <Route path="program/:week" element={<WeekPage />} />
              <Route path="gunluk" element={<DailyLogPage />} />
              <Route path="ilerlemem" element={<AnalyticsPage />} />
              <Route path="egzersiz" element={<InterventionPage />} />
              <Route path="degerlendirme/:phase" element={<AssessmentPage />} />
              <Route path="bilgi" element={<KnowledgePage />} />
              <Route path="ayarlar" element={<SettingsPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Route>
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </AppProvider>
  )
}
