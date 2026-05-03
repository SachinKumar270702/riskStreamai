'use client'

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'

interface ThemeContextValue {
  dark: boolean
  toggle: (isDark: boolean) => void
}

const ThemeContext = createContext<ThemeContextValue>({ dark: true, toggle: () => {} })

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [dark, setDark] = useState(true)
  const [mounted, setMounted] = useState(false)

  const apply = (isDark: boolean) => {
    const html = document.documentElement
    if (isDark) {
      html.setAttribute('data-theme', 'dark')
      html.classList.add('dark')
      html.classList.remove('light')
    } else {
      html.setAttribute('data-theme', 'light')
      html.classList.remove('dark')
      html.classList.add('light')
    }
  }

  useEffect(() => {
    const saved = localStorage.getItem('theme') ?? 'dark'
    const isDark = saved === 'dark'
    setDark(isDark)
    apply(isDark)
    setMounted(true)
  }, [])

  const toggle = (isDark: boolean) => {
    setDark(isDark)
    localStorage.setItem('theme', isDark ? 'dark' : 'light')
    apply(isDark)
  }

  if (!mounted) return null

  return (
    <ThemeContext.Provider value={{ dark, toggle }}>
      {children}
    </ThemeContext.Provider>
  )
}

export const useTheme = () => useContext(ThemeContext)
