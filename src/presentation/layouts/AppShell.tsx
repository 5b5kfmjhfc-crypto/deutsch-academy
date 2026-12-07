import { NavLink, Outlet } from 'react-router-dom'
import {
  BookOpen,
  ChartNoAxesColumnIncreasing,
  House,
  Library,
  UserRound,
} from 'lucide-react'

const navigation = [
  { to: '/', label: 'Home', icon: House, end: true },
  { to: '/learning-path', label: 'Learning Path', icon: BookOpen },
  { to: '/vocabulary', label: 'Vocabulary', icon: Library },
  { to: '/progress', label: 'Progress', icon: ChartNoAxesColumnIncreasing },
  { to: '/profile', label: 'Profile', icon: UserRound },
]

export function AppShell() {
  return (
    <div className="app-frame">
      <aside className="sidebar">
        <div className="brand-lockup">
          <div className="brand-mark" aria-hidden="true">
            <BookOpen size={22} />
          </div>
          <div>
            <div className="brand-name">Deutsch Academy</div>
            <div className="brand-tagline">Learn German. Build your future.</div>
          </div>
        </div>
        <nav className="desktop-nav" aria-label="Primary navigation">
          {navigation.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
            >
              <Icon size={18} strokeWidth={1.8} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-footer">A thoughtful path to German fluency.</div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div className="mobile-brand">
            <div className="brand-mark small" aria-hidden="true">
              <BookOpen size={18} />
            </div>
            <span>Deutsch Academy</span>
          </div>
          <span className="topbar-label">PERSONAL GERMAN LEARNING</span>
          <div className="level-chip">A1 · Beginner</div>
        </header>
        <div className="page-content">
          <Outlet />
        </div>
      </main>

      <nav className="mobile-nav" aria-label="Primary navigation">
        {navigation.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) => `mobile-nav-link${isActive ? ' active' : ''}`}
          >
            <Icon size={19} strokeWidth={1.8} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  )
}
