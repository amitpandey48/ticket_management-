import React, { createContext, useContext, useState, useEffect } from 'react'

const ThemeContext = createContext()

export const themes = {
  light: {
    name: 'Light',
    bg: 'bg-white',
    text: 'text-gray-900',
    border: 'border-gray-200',
    hover: 'hover:bg-gray-50',
    card: 'bg-gray-50',
    input: 'bg-white border-gray-300 text-gray-900',
    primary: 'bg-blue-500 hover:bg-blue-600 text-white',
    secondary: 'bg-gray-200 hover:bg-gray-300 text-gray-900',
    danger: 'bg-red-500 hover:bg-red-600 text-white',
    success: 'bg-green-500 hover:bg-green-600 text-white',
    warning: 'bg-yellow-500 hover:bg-yellow-600 text-white',
    sidebar: 'bg-gray-100 border-gray-200',
  },
  dark: {
    name: 'Dark',
    bg: 'bg-gray-900',
    text: 'text-gray-100',
    border: 'border-gray-700',
    hover: 'hover:bg-gray-800',
    card: 'bg-gray-800',
    input: 'bg-gray-800 border-gray-600 text-gray-100',
    primary: 'bg-blue-600 hover:bg-blue-700 text-white',
    secondary: 'bg-gray-700 hover:bg-gray-600 text-gray-100',
    danger: 'bg-red-600 hover:bg-red-700 text-white',
    success: 'bg-green-600 hover:bg-green-700 text-white',
    warning: 'bg-yellow-600 hover:bg-yellow-700 text-white',
    sidebar: 'bg-gray-800 border-gray-700',
  },
  ocean: {
    name: 'Ocean',
    bg: 'bg-blue-50',
    text: 'text-blue-950',
    border: 'border-blue-200',
    hover: 'hover:bg-blue-100',
    card: 'bg-blue-100',
    input: 'bg-white border-blue-300 text-blue-950',
    primary: 'bg-cyan-500 hover:bg-cyan-600 text-white',
    secondary: 'bg-blue-200 hover:bg-blue-300 text-blue-900',
    danger: 'bg-red-500 hover:bg-red-600 text-white',
    success: 'bg-emerald-500 hover:bg-emerald-600 text-white',
    warning: 'bg-orange-500 hover:bg-orange-600 text-white',
    sidebar: 'bg-blue-200 border-blue-300',
  },
  sunset: {
    name: 'Sunset',
    bg: 'bg-orange-50',
    text: 'text-orange-950',
    border: 'border-orange-200',
    hover: 'hover:bg-orange-100',
    card: 'bg-orange-100',
    input: 'bg-white border-orange-300 text-orange-950',
    primary: 'bg-red-500 hover:bg-red-600 text-white',
    secondary: 'bg-orange-200 hover:bg-orange-300 text-orange-900',
    danger: 'bg-red-600 hover:bg-red-700 text-white',
    success: 'bg-green-500 hover:bg-green-600 text-white',
    warning: 'bg-yellow-500 hover:bg-yellow-600 text-white',
    sidebar: 'bg-orange-200 border-orange-300',
  },
  forest: {
    name: 'Forest',
    bg: 'bg-green-50',
    text: 'text-green-950',
    border: 'border-green-200',
    hover: 'hover:bg-green-100',
    card: 'bg-green-100',
    input: 'bg-white border-green-300 text-green-950',
    primary: 'bg-green-600 hover:bg-green-700 text-white',
    secondary: 'bg-green-200 hover:bg-green-300 text-green-900',
    danger: 'bg-red-500 hover:bg-red-600 text-white',
    success: 'bg-emerald-600 hover:bg-emerald-700 text-white',
    warning: 'bg-yellow-500 hover:bg-yellow-600 text-white',
    sidebar: 'bg-green-200 border-green-300',
  },
  purple: {
    name: 'Purple',
    bg: 'bg-purple-50',
    text: 'text-purple-950',
    border: 'border-purple-200',
    hover: 'hover:bg-purple-100',
    card: 'bg-purple-100',
    input: 'bg-white border-purple-300 text-purple-950',
    primary: 'bg-purple-600 hover:bg-purple-700 text-white',
    secondary: 'bg-purple-200 hover:bg-purple-300 text-purple-900',
    danger: 'bg-red-500 hover:bg-red-600 text-white',
    success: 'bg-green-500 hover:bg-green-600 text-white',
    warning: 'bg-yellow-500 hover:bg-yellow-600 text-white',
    sidebar: 'bg-purple-200 border-purple-300',
  },
}

export const ThemeProvider = ({ children }) => {
  const [currentTheme, setCurrentTheme] = useState('light')

  useEffect(() => {
    const saved = localStorage.getItem('theme')
    if (saved && themes[saved]) {
      setCurrentTheme(saved)
    }
  }, [])

  useEffect(() => {
    localStorage.setItem('theme', currentTheme)
  }, [currentTheme])

  const toggleTheme = (themeName) => {
    if (themes[themeName]) {
      setCurrentTheme(themeName)
    }
  }

  return (
    <ThemeContext.Provider value={{ currentTheme, toggleTheme, theme: themes[currentTheme] }}>
      {children}
    </ThemeContext.Provider>
  )
}

export const useTheme = () => {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider')
  }
  return context
}
