import React, { createContext, useContext, useState, useEffect } from 'react'

const TicketContext = createContext()

const getInitialTickets = () => {
  const saved = localStorage.getItem('tickets')
  if (saved) {
    return JSON.parse(saved)
  }
  return [
    {
      id: 1,
      title: 'Fix login bug',
      description: 'Users unable to login with special characters',
      status: 'open',
      priority: 'high',
      assignee: 'John Doe',
      dueDate: '2026-02-15',
      createdAt: new Date().toISOString(),
      comments: [],
    },
    {
      id: 2,
      title: 'Design new dashboard',
      description: 'Create mockups for new dashboard design',
      status: 'in-progress',
      priority: 'medium',
      assignee: 'Jane Smith',
      dueDate: '2026-02-20',
      createdAt: new Date().toISOString(),
      comments: [],
    },
    {
      id: 3,
      title: 'Update documentation',
      description: 'Update API documentation for v2.0',
      status: 'closed',
      priority: 'low',
      assignee: 'Bob Johnson',
      dueDate: '2026-01-30',
      createdAt: new Date().toISOString(),
      comments: [],
    },
  ]
}

export const TicketProvider = ({ children }) => {
  const [tickets, setTickets] = useState(getInitialTickets())
  const [filter, setFilter] = useState({ status: 'all', priority: 'all' })
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    localStorage.setItem('tickets', JSON.stringify(tickets))
  }, [tickets])

  const addTicket = (ticketData) => {
    const newTicket = {
      id: Date.now(),
      ...ticketData,
      createdAt: new Date().toISOString(),
      comments: [],
    }
    setTickets([newTicket, ...tickets])
    return newTicket
  }

  const updateTicket = (id, updates) => {
    setTickets(tickets.map(ticket => (ticket.id === id ? { ...ticket, ...updates } : ticket)))
  }

  const deleteTicket = (id) => {
    setTickets(tickets.filter(ticket => ticket.id !== id))
  }

  const addComment = (ticketId, comment) => {
    setTickets(
      tickets.map(ticket => {
        if (ticket.id === ticketId) {
          return {
            ...ticket,
            comments: [
              ...ticket.comments,
              {
                id: Date.now(),
                text: comment,
                createdAt: new Date().toISOString(),
              },
            ],
          }
        }
        return ticket
      })
    )
  }

  const deleteComment = (ticketId, commentId) => {
    setTickets(
      tickets.map(ticket => {
        if (ticket.id === ticketId) {
          return {
            ...ticket,
            comments: ticket.comments.filter(c => c.id !== commentId),
          }
        }
        return ticket
      })
    )
  }

  const getFilteredTickets = () => {
    return tickets.filter(ticket => {
      const matchesSearch =
        ticket.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        ticket.description.toLowerCase().includes(searchTerm.toLowerCase())

      const matchesStatus = filter.status === 'all' || ticket.status === filter.status
      const matchesPriority = filter.priority === 'all' || ticket.priority === filter.priority

      return matchesSearch && matchesStatus && matchesPriority
    })
  }

  const getStats = () => {
    return {
      total: tickets.length,
      open: tickets.filter(t => t.status === 'open').length,
      inProgress: tickets.filter(t => t.status === 'in-progress').length,
      closed: tickets.filter(t => t.status === 'closed').length,
      highPriority: tickets.filter(t => t.priority === 'high').length,
    }
  }

  return (
    <TicketContext.Provider
      value={{
        tickets,
        filter,
        setFilter,
        searchTerm,
        setSearchTerm,
        addTicket,
        updateTicket,
        deleteTicket,
        addComment,
        deleteComment,
        getFilteredTickets,
        getStats,
      }}
    >
      {children}
    </TicketContext.Provider>
  )
}

export const useTickets = () => {
  const context = useContext(TicketContext)
  if (!context) {
    throw new Error('useTickets must be used within TicketProvider')
  }
  return context
}
