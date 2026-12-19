import { useEffect, useState } from 'react'
import { NavLink, Navigate, Outlet, useLocation, useNavigate } from 'react-router-dom'
import {
  BookOpen,
  ChartNoAxesCombined,
  ChevronDown,
  House,
  Leaf,
  LogOut,
  Menu,
  NotebookPen,
  Settings,
  ShieldCheck,
  Route,
  X,
} from 'lucide-react'
import { Brand } from '../components/ui'
import { useApp } from '../hooks/useApp'

const navigation = [
  { to: '/app', label: 'Ana Sayfa', icon: House, end: true },
  { to: '/app/program', label: 'Program', icon: Route },
  { to: '/app/gunluk', label: 'Günlük', icon: NotebookPen },
  { to: '/app/ilerlemem', label: 'İlerlemem', icon: ChartNoAxesCombined },
  { to: '/app/bilgi', label: 'Bilgi Merkezi', icon: BookOpen },
]
export function AppLayout() {
  const { mode, state, week, error, notice, dismissNotice, exit } = useApp()
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  useEffect(() => {
    setMenuOpen(false)
    window.scrollTo(0, 0)
  }, [location.pathname])
  if (!mode) return <Navigate to="/" replace />
  if (!state.onboarded) return <Navigate to="/basla" replace />
  const leave = () => {
    exit()
    navigate('/')
  }
  return (
    <div className="app-shell">
      <a href="#main-content" className="skip-link">
        İçeriğe geç
      </a>
      <aside className="sidebar">
        <NavLink to="/app" className="brand-link" aria-label="Search Spiral Breaker ana sayfa">
          <Brand />
        </NavLink>
        <div className="sidebar-caption">SANA AİT BİR ALAN</div>
        <nav aria-label="Ana menü">
          {navigation.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
            >
              <item.icon size={20} strokeWidth={1.7} />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-grow" />
        <div className="sidebar-thought">
          <Leaf size={22} strokeWidth={1.5} />
          <p>
            Her küçük farkındalık,
            <br />
            kendine doğru bir adım.
          </p>
          <span>Kendi hızında ilerle.</span>
        </div>
        <nav aria-label="Tercihler">
          <NavLink
            to="/app/ayarlar"
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
          >
            <Settings size={20} strokeWidth={1.7} />
            Ayarlar
          </NavLink>
          <button className="nav-item" onClick={leave}>
            <LogOut size={20} strokeWidth={1.7} />
            Çıkış yap
          </button>
        </nav>
        <div className="sidebar-footer">
          <ShieldCheck size={14} /> Verilerin senin kontrolünde
        </div>
      </aside>
      <div className="app-main">
        <header className="app-header">
          <div className="desktop-breadcrumb">
            Kendine alan aç <span>/</span>{' '}
            <strong>
              {navigation.find((n) =>
                n.end ? location.pathname === n.to : location.pathname.startsWith(n.to),
              )?.label ?? (location.pathname.includes('ayarlar') ? 'Ayarlar' : 'Beceri pratiği')}
            </strong>
          </div>
          <NavLink to="/app" className="mobile-brand" aria-label="Ana sayfa">
            <Brand compact />
          </NavLink>
          <div className="header-actions">
            <span className="private-label">
              <ShieldCheck size={15} />{' '}
              {mode === 'demo' ? 'Örnek / Simülasyon verisi' : 'Özel kullanım alanın'}
            </span>
            <span className="header-divider" />
            <span className="avatar">
              <Leaf size={19} />
            </span>
            <div className="header-profile">
              <strong>{mode === 'demo' ? 'Demo alanı' : 'Kişisel alanım'}</strong>
              <span>{week}. hafta · Kendi hızında</span>
            </div>
            <button
              className="mobile-menu-button"
              aria-label="Diğer menüler"
              aria-expanded={menuOpen}
              aria-controls="mobile-extra-menu"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
            <ChevronDown className="profile-chevron" size={15} aria-hidden="true" />
          </div>
        </header>
        {menuOpen && (
          <nav id="mobile-extra-menu" className="mobile-extra-menu" aria-label="Diğer menüler">
            <NavLink to="/app/bilgi">
              <BookOpen size={18} /> Bilgi Merkezi
            </NavLink>
            <NavLink to="/app/ayarlar">
              <Settings size={18} /> Ayarlar
            </NavLink>
            <button onClick={leave}>
              <LogOut size={18} /> Çıkış yap
            </button>
          </nav>
        )}
        <main id="main-content" className="main-content">
          {error && (
            <div className="storage-warning" role="alert">
              {error}
            </div>
          )}
          <Outlet />
        </main>
        <footer className="app-footer">
          <span>
            Search Spiral Breaker <span className="footer-dot">·</span> Daha bilinçli bir dijital
            yaşam
          </span>
          <span>Akademik prototip · Tanı veya tedavi aracı değildir.</span>
        </footer>
      </div>
      <nav className="bottom-nav" aria-label="Mobil ana menü">
        {navigation.slice(0, 4).map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            className={({ isActive }) => (isActive ? 'active' : '')}
          >
            <item.icon size={21} strokeWidth={1.8} />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>
      {notice && (
        <div className="toast" role="status">
          <Leaf size={20} />
          <span>{notice}</span>
          <button onClick={dismissNotice} aria-label="Bildirimi kapat">
            <X size={18} />
          </button>
        </div>
      )}
    </div>
  )
}
