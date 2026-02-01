import React from 'react'
import { useTheme } from '../context/ThemeContext'
import { Ticket } from 'lucide-react'
import ThemeSelector from './ThemeSelector'

export const Header = () => {
  const { theme } = useTheme()

  return (
    <header className={`${theme.bg} ${theme.text} border-b border-gray-200 dark:border-gray-700 shadow-sm sticky top-0 z-40`}>
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-red-600 rounded-lg flex items-center justify-center">
            <Ticket size={28} className="text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">ShowBook</h1>
            <p className="text-sm text-gray-500">Book movies & events instantly</p>
          </div>
        </div>
        <ThemeSelector />
      </div>
    </header>
  )
}
