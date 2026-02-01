import React from 'react'
import { useTheme } from '../context/ThemeContext'
import { Sun, Moon, Palette } from 'lucide-react'
import { themes } from '../context/ThemeContext'

export const ThemeSelector = () => {
  const { currentTheme, toggleTheme } = useTheme()
  const [isOpen, setIsOpen] = React.useState(false)

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="p-2 rounded-lg transition-all hover:scale-110"
        title="Change theme"
      >
        <Palette size={20} />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 z-50">
          <div className="p-3">
            <h3 className="text-sm font-semibold mb-3 text-gray-700 dark:text-gray-300">
              Themes
            </h3>
            <div className="grid grid-cols-2 gap-2">
              {Object.entries(themes).map(([key, value]) => (
                <button
                  key={key}
                  onClick={() => {
                    toggleTheme(key)
                    setIsOpen(false)
                  }}
                  className={`p-2 rounded text-sm font-medium transition-all ${
                    currentTheme === key
                      ? 'ring-2 ring-blue-500 bg-blue-100 dark:bg-blue-900'
                      : 'hover:bg-gray-100 dark:hover:bg-gray-700'
                  }`}
                >
                  {value.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default ThemeSelector
