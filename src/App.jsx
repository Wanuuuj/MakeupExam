import { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'
import Navbar from './components/Navbar'
import Dashboard from './pages/Dashboard'
import Events from './pages/Events'
import Participants from './pages/Participants'

const initialEvents = [
  {
    id: 'event-1',
    name: 'Corporate Training Session',
    date: '2026-06-14',
    venue: 'Studio A',
    organizer: 'Mohit Sharma',
    status: 'Upcoming',
  },
  {
    id: 'event-2',
    name: 'Quarterly Planning Meeting',
    date: '2026-05-20',
    venue: 'Hall 3',
    organizer: 'Neha Kapoor',
    status: 'Completed',
  },
]

const initialParticipants = [
  {
    id: 'participant-1',
    name: 'Anjali Sharma',
    email: 'anjali@example.com',
    eventId: 'event-1',
    eventName: 'Corporate Training Session',
  },
  {
    id: 'participant-2',
    name: 'Rohit Singh',
    email: 'rohit@example.com',
    eventId: 'event-2',
    eventName: 'Quarterly Planning Meeting',
  },
]

function App() {
  const [events, setEvents] = useState(initialEvents)
  const [participants, setParticipants] = useState(initialParticipants)

  function createId(prefix) {
    return `${prefix}-${Math.random().toString(36).slice(2, 10)}`
  }

  function addEvent(eventData) {
    setEvents((current) => [
      ...current,
      {
        id: createId('event'),
        ...eventData,
      },
    ])
  }

  function deleteEvent(eventId) {
    setEvents((current) => current.filter((item) => item.id !== eventId))
    setParticipants((current) => current.filter((participant) => participant.eventId !== eventId))
  }

  function markEventCompleted(eventId) {
    setEvents((current) =>
      current.map((item) =>
        item.id === eventId ? { ...item, status: 'Completed' } : item,
      ),
    )
  }

  function addParticipant(participantData) {
    setParticipants((current) => [
      ...current,
      {
        id: createId('participant'),
        ...participantData,
      },
    ])
  }

  function deleteParticipant(participantId) {
    setParticipants((current) => current.filter((item) => item.id !== participantId))
  }

  return (
    <BrowserRouter>
      <div className="app-container">
        <Navbar />
        <main className="app-content">
          <Routes>
            <Route path="/" element={<Dashboard events={events} participants={participants} />} />
            <Route
              path="/events"
              element={
                <Events
                  events={events}
                  onAddEvent={addEvent}
                  onDeleteEvent={deleteEvent}
                  onMarkCompleted={markEventCompleted}
                />
              }
            />
            <Route
              path="/participants"
              element={
                <Participants
                  participants={participants}
                  events={events}
                  onAddParticipant={addParticipant}
                  onDeleteParticipant={deleteParticipant}
                />
              }
            />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}

export default App
