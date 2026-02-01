import React from 'react'
import { useTheme } from '../context/ThemeContext'

export const Footer = () => {
  const { theme } = useTheme()

  return (
    <footer className={`mt-12 border-t ${theme.border} ${theme.bg} ${theme.text}`}>
      <div className="max-w-7xl mx-auto px-4 py-6 flex items-center justify-between">
        <div>
          <p className="text-sm">© {new Date().getFullYear()} ShowBook</p>
          <p className="text-xs text-gray-500">Created by Amit</p>
        </div>
        <div className="text-sm text-gray-500">Built with React & Tailwind</div>
      </div>
    </footer>
  )
}

export default Footer
