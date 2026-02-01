import React from 'react'
import { useTheme } from '../context/ThemeContext'
import { Trash2, MessageSquare, Edit2, X } from 'lucide-react'
import { useTickets } from '../context/TicketContext'

export const TicketDetail = ({ ticket, onClose, onUpdate }) => {
  const { theme } = useTheme()
  const { addComment, deleteComment, updateTicket } = useTickets()
  const [comment, setComment] = React.useState('')
  const [isEditing, setIsEditing] = React.useState(false)
  const [editData, setEditData] = React.useState(ticket)

  const handleAddComment = () => {
    if (comment.trim()) {
      addComment(ticket.id, comment)
      setComment('')
    }
  }

  const handleSaveEdit = () => {
    updateTicket(ticket.id, editData)
    setIsEditing(false)
    onUpdate()
  }

  const priorityColor = {
    low: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
    medium: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
    high: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
  }

  const statusColor = {
    open: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
    'in-progress': 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
    closed: 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200',
  }

  const updatedTicket = editData

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className={`${theme.bg} ${theme.text} rounded-lg shadow-2xl w-full max-w-3xl max-h-96 overflow-y-auto`}>
        <div className="sticky top-0 flex justify-between items-center p-6 border-b border-gray-300 dark:border-gray-700 bg-opacity-95">
          <h2 className="text-2xl font-bold">Ticket #{ticket.id}</h2>
          <button onClick={onClose} className="p-1 hover:bg-gray-200 dark:hover:bg-gray-700 rounded">
            <X size={24} />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {isEditing ? (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold mb-2">Title</label>
                <input
                  type="text"
                  value={editData.title}
                  onChange={(e) => setEditData({ ...editData, title: e.target.value })}
                  className={`w-full p-2 border rounded ${theme.input}`}
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">Description</label>
                <textarea
                  value={editData.description}
                  onChange={(e) => setEditData({ ...editData, description: e.target.value })}
                  className={`w-full p-2 border rounded h-24 ${theme.input}`}
                />
              </div>
            </div>
          ) : (
            <div>
              <h3 className="text-2xl font-bold mb-2">{ticket.title}</h3>
              <p className={`text-base ${theme.text}`}>{ticket.description}</p>
            </div>
          )}

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-semibold text-gray-600 dark:text-gray-400">Status</label>
              {isEditing ? (
                <select
                  value={editData.status}
                  onChange={(e) => setEditData({ ...editData, status: e.target.value })}
                  className={`w-full p-2 border rounded ${theme.input}`}
                >
                  <option value="open">Open</option>
                  <option value="in-progress">In Progress</option>
                  <option value="closed">Closed</option>
                </select>
              ) : (
                <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold mt-1 ${statusColor[ticket.status]}`}>
                  {ticket.status === 'in-progress' ? 'In Progress' : ticket.status.charAt(0).toUpperCase() + ticket.status.slice(1)}
                </span>
              )}
            </div>

            <div>
              <label className="text-sm font-semibold text-gray-600 dark:text-gray-400">Priority</label>
              {isEditing ? (
                <select
                  value={editData.priority}
                  onChange={(e) => setEditData({ ...editData, priority: e.target.value })}
                  className={`w-full p-2 border rounded ${theme.input}`}
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
              ) : (
                <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold mt-1 ${priorityColor[ticket.priority]}`}>
                  {ticket.priority.charAt(0).toUpperCase() + ticket.priority.slice(1)}
                </span>
              )}
            </div>

            <div>
              <label className="text-sm font-semibold text-gray-600 dark:text-gray-400">Assignee</label>
              {isEditing ? (
                <input
                  type="text"
                  value={editData.assignee}
                  onChange={(e) => setEditData({ ...editData, assignee: e.target.value })}
                  className={`w-full p-2 border rounded ${theme.input}`}
                />
              ) : (
                <p className="mt-1">{ticket.assignee}</p>
              )}
            </div>

            <div>
              <label className="text-sm font-semibold text-gray-600 dark:text-gray-400">Due Date</label>
              {isEditing ? (
                <input
                  type="date"
                  value={editData.dueDate}
                  onChange={(e) => setEditData({ ...editData, dueDate: e.target.value })}
                  className={`w-full p-2 border rounded ${theme.input}`}
                />
              ) : (
                <p className="mt-1">{new Date(ticket.dueDate).toLocaleDateString()}</p>
              )}
            </div>
          </div>

          <div className="border-t border-gray-300 dark:border-gray-700 pt-4">
            <div className="flex items-center gap-2 mb-4">
              <MessageSquare size={20} />
              <h4 className="font-semibold">Comments ({ticket.comments.length})</h4>
            </div>

            <div className="space-y-3 mb-4 max-h-32 overflow-y-auto">
              {ticket.comments.map((c) => (
                <div key={c.id} className={`p-3 rounded ${theme.card}`}>
                  <div className="flex justify-between items-start">
                    <p className="text-sm">{c.text}</p>
                    <button
                      onClick={() => deleteComment(ticket.id, c.id)}
                      className="text-red-500 hover:text-red-700"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    {new Date(c.createdAt).toLocaleString()}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex gap-2">
              <input
                type="text"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Add a comment..."
                className={`flex-1 p-2 border rounded ${theme.input}`}
                onKeyPress={(e) => e.key === 'Enter' && handleAddComment()}
              />
              <button
                onClick={handleAddComment}
                className={`px-4 py-2 rounded font-semibold ${theme.primary}`}
              >
                Add
              </button>
            </div>
          </div>

          <div className="flex gap-3 justify-end border-t border-gray-300 dark:border-gray-700 pt-4">
            {isEditing ? (
              <>
                <button
                  onClick={() => {
                    setIsEditing(false)
                    setEditData(ticket)
                  }}
                  className={`px-4 py-2 rounded font-semibold ${theme.secondary}`}
                >
                  Cancel
                </button>
                <button onClick={handleSaveEdit} className={`px-4 py-2 rounded font-semibold ${theme.primary}`}>
                  Save
                </button>
              </>
            ) : (
              <button
                onClick={() => setIsEditing(true)}
                className={`flex items-center gap-2 px-4 py-2 rounded font-semibold ${theme.secondary}`}
              >
                <Edit2 size={18} /> Edit
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
