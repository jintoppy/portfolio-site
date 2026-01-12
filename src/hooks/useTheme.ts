import { useContext } from 'react'
import { ThemeContext } from '../components/layout/ThemeProvider'

/**
 * Custom hook to access theme context
 * @returns {object} - Theme state and toggle function
 * @throws {Error} - If used outside of ThemeProvider
 */
export function useTheme() {
  const context = useContext(ThemeContext)

  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }

  return context
}
