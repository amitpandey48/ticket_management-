import React from 'react'
import { useTheme } from '../context/ThemeContext'
import { X } from 'lucide-react'
import { useTickets } from '../context/TicketContext'

export const BookingModal = ({ event, onClose }) => {
  const { theme } = useTheme()
  const { addTicket } = useTickets()
  const [showtime, setShowtime] = React.useState('18:00')
  const [date, setDate] = React.useState(new Date().toISOString().slice(0, 10))
  const [seats, setSeats] = React.useState(1)

  const handleConfirm = () => {
    const ticketData = {
      title: `Booking - ${event.title}`,
      description: `Show: ${date} ${showtime} • Seats: ${seats} • ${event.genre}`,
      status: 'open',
      priority: 'medium',
      assignee: 'Guest',
      dueDate: date,
    }
    addTicket(ticketData)
    onClose()
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className={`${theme.bg} ${theme.text} rounded-lg shadow-2xl w-full max-w-xl`}>
        <div className="flex justify-between items-center p-4 border-b border-gray-300 dark:border-gray-700">
          <h2 className="text-xl font-bold">Booking: {event.title}</h2>
          <button onClick={onClose} className="p-1 hover:bg-gray-200 dark:hover:bg-gray-700 rounded">
            <X size={20} />
          </button>
        </div>

        <div className="p-6 space-y-4">
          <div className="flex gap-4 items-center">
            <img src={event.image} alt={event.title} className="w-24 h-32 object-cover rounded" />
            <div>
              <p className="font-semibold">{event.title}</p>
              <p className="text-sm text-gray-500">{event.genre} • {event.duration}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold mb-1">Date</label>
              <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className={`w-full p-2 border rounded ${theme.input}`} />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1">Showtime</label>
              <select value={showtime} onChange={(e) => setShowtime(e.target.value)} className={`w-full p-2 border rounded ${theme.input}`}>
                <option>10:00</option>
                <option>13:00</option>
                <option>16:00</option>
                <option>18:00</option>
                <option>21:00</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-1">Seats</label>
            <input type="number" min="1" max="10" value={seats} onChange={(e) => setSeats(Number(e.target.value))} className={`w-24 p-2 border rounded ${theme.input}`} />
          </div>

          <div className="flex justify-end gap-3 border-t border-gray-300 dark:border-gray-700 pt-4">
            <button onClick={onClose} className={`px-4 py-2 rounded font-semibold ${theme.secondary}`}>Cancel</button>
            <button onClick={handleConfirm} className={`px-4 py-2 rounded font-semibold ${theme.primary}`}>Confirm Booking</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default BookingModal
