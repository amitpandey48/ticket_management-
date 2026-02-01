import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import { ThemeProvider } from './context/ThemeContext.jsx'
import { TicketProvider } from './context/TicketContext.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ThemeProvider>
      <TicketProvider>
        <App />
      </TicketProvider>
    </ThemeProvider>
  </React.StrictMode>
)
