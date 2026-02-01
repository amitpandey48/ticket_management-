import React from 'react'
import { useTheme } from '../context/ThemeContext'
import { useTickets } from '../context/TicketContext'
import { X, AlertCircle } from 'lucide-react'

export const CreateTicketModal = ({ onClose, onCreated }) => {
  const { theme } = useTheme()
  const { addTicket } = useTickets()
  const [formData, setFormData] = React.useState({
    title: '',
    description: '',
    priority: 'medium',
    status: 'open',
    assignee: '',
    dueDate: '',
  })
  const [errors, setErrors] = React.useState({})

  const validate = () => {
    const newErrors = {}
    if (!formData.title.trim()) newErrors.title = 'Title is required'
    if (!formData.description.trim()) newErrors.description = 'Description is required'
    if (!formData.assignee.trim()) newErrors.assignee = 'Assignee is required'
    if (!formData.dueDate) newErrors.dueDate = 'Due date is required'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (validate()) {
      addTicket(formData)
      onCreated()
      onClose()
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className={`${theme.bg} ${theme.text} rounded-lg shadow-2xl w-full max-w-2xl`}>
        <div className="flex justify-between items-center p-6 border-b border-gray-300 dark:border-gray-700">
          <h2 className="text-2xl font-bold">Create New Ticket</h2>
          <button onClick={onClose} className="p-1 hover:bg-gray-200 dark:hover:bg-gray-700 rounded">
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-semibold mb-2">Title *</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Enter ticket title"
              className={`w-full p-3 border rounded ${theme.input} focus:outline-none focus:ring-2 focus:ring-blue-500`}
            />
            {errors.title && (
              <div className="flex items-center gap-1 mt-1 text-red-500 text-sm">
                <AlertCircle size={16} /> {errors.title}
              </div>
            )}
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">Description *</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Enter detailed description"
              rows="4"
              className={`w-full p-3 border rounded ${theme.input} focus:outline-none focus:ring-2 focus:ring-blue-500`}
            />
            {errors.description && (
              <div className="flex items-center gap-1 mt-1 text-red-500 text-sm">
                <AlertCircle size={16} /> {errors.description}
              </div>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold mb-2">Priority</label>
              <select
                name="priority"
                value={formData.priority}
                onChange={handleChange}
                className={`w-full p-3 border rounded ${theme.input} focus:outline-none focus:ring-2 focus:ring-blue-500`}
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">Status</label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className={`w-full p-3 border rounded ${theme.input} focus:outline-none focus:ring-2 focus:ring-blue-500`}
              >
                <option value="open">Open</option>
                <option value="in-progress">In Progress</option>
                <option value="closed">Closed</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">Assignee *</label>
            <input
              type="text"
              name="assignee"
              value={formData.assignee}
              onChange={handleChange}
              placeholder="Enter assignee name"
              className={`w-full p-3 border rounded ${theme.input} focus:outline-none focus:ring-2 focus:ring-blue-500`}
            />
            {errors.assignee && (
              <div className="flex items-center gap-1 mt-1 text-red-500 text-sm">
                <AlertCircle size={16} /> {errors.assignee}
              </div>
            )}
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">Due Date *</label>
            <input
              type="date"
              name="dueDate"
              value={formData.dueDate}
              onChange={handleChange}
              className={`w-full p-3 border rounded ${theme.input} focus:outline-none focus:ring-2 focus:ring-blue-500`}
            />
            {errors.dueDate && (
              <div className="flex items-center gap-1 mt-1 text-red-500 text-sm">
                <AlertCircle size={16} /> {errors.dueDate}
              </div>
            )}
          </div>

          <div className="flex gap-3 justify-end border-t border-gray-300 dark:border-gray-700 pt-4">
            <button
              type="button"
              onClick={onClose}
              className={`px-6 py-2 rounded font-semibold ${theme.secondary}`}
            >
              Cancel
            </button>
            <button type="submit" className={`px-6 py-2 rounded font-semibold ${theme.primary}`}>
              Create Ticket
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
