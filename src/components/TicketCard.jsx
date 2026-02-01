import React from 'react'
import { useTheme } from '../context/ThemeContext'
import { Trash2, Eye } from 'lucide-react'

export const TicketCard = ({ ticket, onView, onDelete }) => {
  const { theme } = useTheme()

  const priorityColors = {
    low: 'border-l-green-500 bg-green-50 dark:bg-green-900 dark:bg-opacity-20',
    medium: 'border-l-yellow-500 bg-yellow-50 dark:bg-yellow-900 dark:bg-opacity-20',
    high: 'border-l-red-500 bg-red-50 dark:bg-red-900 dark:bg-opacity-20',
  }

  const statusBadgeColors = {
    open: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
    'in-progress': 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
    closed: 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200',
  }

  return (
    <div className={`border-l-4 p-4 rounded-lg border border-gray-200 dark:border-gray-700 transition-all hover:shadow-lg ${priorityColors[ticket.priority]}`}>
      <div className="flex justify-between items-start mb-2">
        <div className="flex-1">
          <h3 className="font-bold text-lg mb-1">#{ticket.id} {ticket.title}</h3>
          <p className={`text-sm ${theme.text} opacity-75 mb-3`}>{ticket.description}</p>
        </div>
        <button
          onClick={() => onDelete(ticket.id)}
          className="text-red-500 hover:text-red-700 p-1 hover:bg-red-50 dark:hover:bg-red-900 dark:hover:bg-opacity-30 rounded transition-all"
          title="Delete ticket"
        >
          <Trash2 size={18} />
        </button>
      </div>

      <div className="flex flex-wrap gap-2 mb-3">
        <span className={`px-2 py-1 rounded-full text-xs font-semibold ${statusBadgeColors[ticket.status]}`}>
          {ticket.status === 'in-progress' ? 'In Progress' : ticket.status.charAt(0).toUpperCase() + ticket.status.slice(1)}
        </span>
        <span className="px-2 py-1 rounded-full text-xs font-semibold bg-gray-200 dark:bg-gray-700">
          {ticket.priority.charAt(0).toUpperCase() + ticket.priority.slice(1)}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2 text-sm mb-3 text-gray-600 dark:text-gray-400">
        <div>
          <span className="font-semibold">Assignee:</span> {ticket.assignee}
        </div>
        <div>
          <span className="font-semibold">Due:</span> {new Date(ticket.dueDate).toLocaleDateString()}
        </div>
      </div>

      <div className="flex justify-between items-center">
        <span className="text-xs text-gray-500">
          {ticket.comments.length} comment{ticket.comments.length !== 1 ? 's' : ''}
        </span>
        <button
          onClick={() => onView(ticket)}
          className={`flex items-center gap-2 px-3 py-1 rounded text-sm font-semibold transition-all ${theme.primary}`}
        >
          <Eye size={16} /> View
        </button>
      </div>
    </div>
  )
}
