import React from 'react'
import { useTheme } from '../context/ThemeContext'
import { useTickets } from '../context/TicketContext'
import { Search, Plus } from 'lucide-react'

export const TicketFilters = ({ onCreateClick }) => {
  const { theme } = useTheme()
  const { filter, setFilter, searchTerm, setSearchTerm } = useTickets()

  return (
    <div className={`${theme.bg} ${theme.text} rounded-lg p-6 border border-gray-200 dark:border-gray-700 shadow-sm`}>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
        <div>
          <label className="block text-sm font-semibold mb-2">Search</label>
          <div className="relative">
            <Search className="absolute left-3 top-3 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Search tickets..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className={`w-full pl-10 pr-4 py-2 border rounded ${theme.input} focus:outline-none focus:ring-2 focus:ring-blue-500`}
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold mb-2">Status</label>
          <select
            value={filter.status}
            onChange={(e) => setFilter({ ...filter, status: e.target.value })}
            className={`w-full p-2 border rounded ${theme.input} focus:outline-none focus:ring-2 focus:ring-blue-500`}
          >
            <option value="all">All Status</option>
            <option value="open">Open</option>
            <option value="in-progress">In Progress</option>
            <option value="closed">Closed</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-semibold mb-2">Priority</label>
          <select
            value={filter.priority}
            onChange={(e) => setFilter({ ...filter, priority: e.target.value })}
            className={`w-full p-2 border rounded ${theme.input} focus:outline-none focus:ring-2 focus:ring-blue-500`}
          >
            <option value="all">All Priorities</option>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>

        <div className="flex items-end">
          <button
            onClick={onCreateClick}
            className={`w-full flex items-center justify-center gap-2 px-4 py-2 rounded font-semibold ${theme.primary}`}
          >
            <Plus size={20} /> New Ticket
          </button>
        </div>
      </div>
    </div>
  )
}
