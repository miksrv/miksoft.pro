import React, { createContext, useContext, useEffect, useState } from 'react'

type Theme = 'dark' | 'light'

interface ThemeContextValue {
    theme: Theme
    toggleTheme: () => void
}

const ThemeContext = createContext<ThemeContextValue>({
    theme: 'dark',
    toggleTheme: () => {}
})

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [theme, setTheme] = useState<Theme>('dark')

    useEffect(() => {
        const stored = document.documentElement.getAttribute('data-theme') as Theme | null
        if (stored === 'light' || stored === 'dark') {
            setTheme(stored)
        }
    }, [])

    // Side effects stay out of the setState updater: React may call an updater twice.
    const toggleTheme = () => {
        const next: Theme = theme === 'dark' ? 'light' : 'dark'

        setTheme(next)
        document.documentElement.setAttribute('data-theme', next)

        try {
            localStorage.setItem('theme', next)
        } catch {
            // Storage blocked (private mode): the theme still applies for this visit
        }
    }

    return <ThemeContext.Provider value={{ theme, toggleTheme }}>{children}</ThemeContext.Provider>
}

export const useTheme = (): ThemeContextValue => useContext(ThemeContext)
