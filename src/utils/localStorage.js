const STORAGE_KEY = 'financeflow_transactions'
const THEME_KEY = 'financeflow_theme'

export const loadTransactions = () => {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    return JSON.parse(raw)
  } catch {
    return null
  }
}

export const saveTransactions = (transactions) => {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions))
  } catch {
    console.warn('localStorage unavailable')
  }
}

export const loadTheme = () => {
  try {
    return window.localStorage.getItem(THEME_KEY) ?? 'dark'
  } catch {
    return 'dark'
  }
}

export const saveTheme = (theme) => {
  try {
    window.localStorage.setItem(THEME_KEY, theme)
  } catch {
    console.warn('localStorage unavailable')
  }
}

export const applyTheme = (theme) => {
  if (typeof document === 'undefined') return

  const root = document.documentElement
  root.classList.remove('dark', 'light')
  root.classList.add(theme)
}
