import React from 'react'
import { useTheme } from '../context/ThemeContext'
import { useTickets } from '../context/TicketContext'
import { BarChart3, AlertCircle, CheckCircle, Clock } from 'lucide-react'

export const Dashboard = () => {
  const { theme } = useTheme()
  const { getStats } = useTickets()
  const stats = getStats()

  const statCards = [
    {
      label: 'Total Tickets',
      value: stats.total,
      icon: BarChart3,
      color: 'bg-blue-50 dark:bg-blue-900 dark:bg-opacity-20 text-blue-600 dark:text-blue-300',
    },
    {
      label: 'Open',
      value: stats.open,
      icon: AlertCircle,
      color: 'bg-red-50 dark:bg-red-900 dark:bg-opacity-20 text-red-600 dark:text-red-300',
    },
    {
      label: 'In Progress',
      value: stats.inProgress,
      icon: Clock,
      color: 'bg-yellow-50 dark:bg-yellow-900 dark:bg-opacity-20 text-yellow-600 dark:text-yellow-300',
    },
    {
      label: 'Closed',
      value: stats.closed,
      icon: CheckCircle,
      color: 'bg-green-50 dark:bg-green-900 dark:bg-opacity-20 text-green-600 dark:text-green-300',
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {statCards.map((stat) => {
        const Icon = stat.icon
        return (
          <div key={stat.label} className={`${theme.bg} ${theme.text} p-6 rounded-lg border border-gray-200 dark:border-gray-700 shadow-sm`}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 dark:text-gray-400 text-sm font-semibold mb-1">
                  {stat.label}
                </p>
                <p className="text-3xl font-bold">{stat.value}</p>
              </div>
              <div className={`p-3 rounded-lg ${stat.color}`}>
                <Icon size={24} />
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
