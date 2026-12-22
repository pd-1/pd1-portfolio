import { useEffect, useState } from 'react'

export type Theme = 'cosmic' | 'deep' | 'shallow'

const STORAGE_KEY = 'portfolio-theme'
const themes: Theme[] = ['cosmic', 'deep', 'shallow']

function getInitialTheme(): Theme {
  const saved = localStorage.getItem(STORAGE_KEY)
  return themes.includes(saved as Theme) ? (saved as Theme) : 'cosmic'
}

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem(STORAGE_KEY, theme)
  }, [theme])

  return { theme, setTheme }
}
