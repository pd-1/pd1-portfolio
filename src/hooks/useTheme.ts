import { useEffect, useState } from 'react'

export type Theme = 'cosmic' | 'deep' | 'shallow'

export function useTheme() {
  const [theme, setTheme] = useState<Theme>('cosmic')

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  return { theme, setTheme }
}
