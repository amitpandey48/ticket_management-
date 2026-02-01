import React from 'react'
import { Header } from './components/Header'
import { Dashboard } from './components/Dashboard'
import { TicketFilters } from './components/TicketFilters'
import { TicketCard } from './components/TicketCard'
import EventCard from './components/EventCard'
import BookingModal from './components/BookingModal'
import { TicketDetail } from './components/TicketDetail'
import { CreateTicketModal } from './components/CreateTicketModal'
import Footer from './components/Footer'
import { useTheme } from './context/ThemeContext'
import { useTickets } from './context/TicketContext'
import './index.css'

function App() {
  const { theme } = useTheme()
  const { deleteTicket, getFilteredTickets } = useTickets()
  const [selectedTicket, setSelectedTicket] = React.useState(null)
  const [showCreateModal, setShowCreateModal] = React.useState(false)
  const [refreshKey, setRefreshKey] = React.useState(0)
  const [bookingEvent, setBookingEvent] = React.useState(null)

  const filteredTickets = getFilteredTickets()

  const sampleEvents = [
    {
      id: 'm1',
      title: 'Galactic Wars: New Dawn',
      genre: 'Sci-Fi • Action',
      duration: '2h 20m',
      language: 'English',
      rating: '8.6',
      image: 'https://images.unsplash.com/photo-1517602302552-471fe67acf66?auto=format&fit=crop&w=800&q=60',
    },
    {
      id: 'm2',
      title: 'Love & Strings',
      genre: 'Romance • Drama',
      duration: '1h 45m',
      language: 'Hindi',
      rating: '7.9',
      image: 'https://images.unsplash.com/photo-1533777324565-a040eb52fac2?auto=format&fit=crop&w=800&q=60',
    },
    {
      id: 'm3',
      title: 'The Haunted Lake',
      genre: 'Horror • Mystery',
      duration: '2h 5m',
      language: 'English',
      rating: '7.2',
      image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=60',
    },
    {
      id: 'm4',
      title: 'The Chef’s Journey',
      genre: 'Comedy • Family',
      duration: '1h 50m',
      language: 'English',
      rating: '8.0',
      image: 'https://images.unsplash.com/photo-1529692236671-f1e5d9f8d0c2?auto=format&fit=crop&w=800&q=60',
    },
  ]

  const handleDeleteTicket = (id) => {
    if (window.confirm('Are you sure you want to delete this ticket?')) {
      deleteTicket(id)
      if (selectedTicket?.id === id) {
        setSelectedTicket(null)
      }
    }
  }

  const handleTicketCreated = () => {
    setRefreshKey((prev) => prev + 1)
  }

  return (
    <div className={`min-h-screen ${theme.bg} ${theme.text} transition-colors duration-300`}>
      <Header />
      <main className="max-w-7xl mx-auto px-4 py-8">
        <Dashboard key={refreshKey} />
        <TicketFilters onCreateClick={() => setShowCreateModal(true)} />

        <section className="mt-8">
          <h2 className="text-2xl font-bold mb-4">Now Showing</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {sampleEvents.map((ev) => (
              <EventCard key={ev.id} event={ev} onBook={(e) => setBookingEvent(e)} />
            ))}
          </div>
        </section>

        {filteredTickets.length > 0 ? (
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredTickets.map((ticket) => (
              <TicketCard
                key={ticket.id}
                ticket={ticket}
                onView={setSelectedTicket}
                onDelete={handleDeleteTicket}
              />
            ))}
          </div>
        ) : (
          <div className={`mt-8 text-center py-12 rounded-lg ${theme.card}`}>
            <p className="text-xl font-semibold text-gray-600 dark:text-gray-400">
              No tickets found
            </p>
            <p className="text-gray-500 dark:text-gray-500 mt-2">
              Try adjusting your filters or create a new ticket
            </p>
          </div>
        )}
      </main>

      {selectedTicket && (
        <TicketDetail
          ticket={selectedTicket}
          onClose={() => setSelectedTicket(null)}
          onUpdate={() => {
            setRefreshKey((prev) => prev + 1)
          }}
        />
      )}

      {showCreateModal && (
          <CreateTicketModal
          onClose={() => setShowCreateModal(false)}
          onCreated={handleTicketCreated}
        />
      )}

      {bookingEvent && (
        <BookingModal event={bookingEvent} onClose={() => setBookingEvent(null)} />
      )}
        <Footer />
      </div>
  )
}

export default App
