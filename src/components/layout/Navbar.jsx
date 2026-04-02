import { BarChart3, CreditCard, LayoutDashboard, Moon, Sun } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { useFinanceStore } from '../../store/useFinanceStore'
import { RoleDropdown } from '../ui/RoleDropdown'

const links = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/transactions', label: 'Transactions', icon: CreditCard },
  { to: '/insights', label: 'Insights', icon: BarChart3 },
]

export function Navbar() {
  const theme = useFinanceStore((state) => state.theme)
  const toggleTheme = useFinanceStore((state) => state.toggleTheme)

  return (
    <header className="navbar">
      <div className="navbar-brand">
        <div className="brand-mark">F</div>
        <div>
          <p className="brand-title">FinanceFlow</p>
          <p className="brand-subtitle">Personal finance cockpit</p>
        </div>
      </div>

      <nav className="navbar-links" aria-label="Primary navigation">
        {links.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `nav-pill ${isActive ? 'nav-pill-active' : ''}`.trim()
            }
          >
            <Icon size={16} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="navbar-actions">
        <RoleDropdown />
        <button
          className="icon-button theme-toggle"
          type="button"
          aria-label="Toggle theme"
          onClick={toggleTheme}
        >
          {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
        </button>
      </div>
    </header>
  )
}
