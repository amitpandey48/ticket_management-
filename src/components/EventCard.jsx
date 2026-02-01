import React from 'react'
import { useTheme } from '../context/ThemeContext'
import { Star, Play } from 'lucide-react'

export const EventCard = ({ event, onBook }) => {
  const { theme } = useTheme()

  return (
    <div className={`rounded-lg overflow-hidden shadow-lg transition-all hover:shadow-2xl ${theme.card}`}>
      <div className="relative h-72 w-full">
        <img src={event.image} alt={event.title} className="object-cover w-full h-full" />
        <div className="absolute left-3 top-3 bg-black bg-opacity-50 text-white px-2 py-1 rounded">
          <div className="flex items-center gap-2 text-sm">
            <Star size={14} />
            <span className="font-semibold">{event.rating}</span>
          </div>
        </div>
      </div>

      <div className="p-4">
        <h3 className="font-bold text-lg mb-1">{event.title}</h3>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">{event.genre} • {event.duration}</p>

        <div className="flex items-center justify-between">
          <div className="text-sm text-gray-500">{event.language}</div>
          <button
            onClick={() => onBook(event)}
            className={`flex items-center gap-2 px-3 py-1 rounded font-semibold ${theme.primary}`}
          >
            <Play size={16} /> Book
          </button>
        </div>
      </div>
    </div>
  )
}

export default EventCard
