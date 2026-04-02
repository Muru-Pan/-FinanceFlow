import { useEffect, useRef, useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { useFinanceStore } from '../../store/useFinanceStore'

const ROLES = [
  { value: 'Admin', dotClass: 'role-admin' },
  { value: 'Viewer', dotClass: 'role-viewer' },
]

export function RoleDropdown() {
  const role = useFinanceStore((state) => state.role)
  const setRole = useFinanceStore((state) => state.setRole)
  const [open, setOpen] = useState(false)
  const rootRef = useRef(null)

  useEffect(() => {
    const handlePointerDown = (event) => {
      if (!rootRef.current?.contains(event.target)) {
        setOpen(false)
      }
    }

    document.addEventListener('mousedown', handlePointerDown)
    return () => document.removeEventListener('mousedown', handlePointerDown)
  }, [])

  const currentRole = ROLES.find((item) => item.value === role) ?? ROLES[0]

  return (
    <div className="role-dropdown" ref={rootRef}>
      <button
        type="button"
        className={`role-select ${open ? 'role-select-open' : ''}`}
        onClick={() => setOpen((value) => !value)}
        aria-haspopup="menu"
        aria-expanded={open}
      >
        <span className={`role-dot ${currentRole.dotClass}`} aria-hidden="true" />
        <span className="role-label">{role}</span>
        <ChevronDown size={14} className={`role-chevron ${open ? 'role-chevron-open' : ''}`} />
      </button>

      {open ? (
        <div className="role-menu" role="menu" aria-label="Choose role">
          {ROLES.map((option) => (
            <button
              key={option.value}
              type="button"
              role="menuitemradio"
              aria-checked={role === option.value}
              className={`role-option ${role === option.value ? 'role-option-active' : ''}`}
              onClick={() => {
                setRole(option.value)
                setOpen(false)
              }}
            >
              <span className={`role-dot ${option.dotClass}`} aria-hidden="true" />
              <span>{option.value}</span>
            </button>
          ))}
        </div>
      ) : null}
    </div>
  )
}
