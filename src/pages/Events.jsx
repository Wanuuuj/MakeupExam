import { useState } from 'react'

function Events({ events, onAddEvent, onDeleteEvent, onMarkCompleted }) {
  const [formValues, setFormValues] = useState({
    name: '',
    date: '',
    venue: '',
    organizer: '',
  })

  function handleChange(event) {
    const { name, value } = event.target
    setFormValues((current) => ({ ...current, [name]: value }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    const { name, date, venue, organizer } = formValues
    if (!name || !date || !venue || !organizer) return

    onAddEvent({
      ...formValues,
      status: 'Upcoming',
    })

    setFormValues({ name: '', date: '', venue: '', organizer: '' })
  }

  return (
    <section className="page page-events">
      <div className="page-title">
        <div>
          <p className="eyebrow">Events Module</p>
          <h1>Manage Events</h1>
          <p className="subtitle">Create new events, mark them complete, and keep the list current.</p>
        </div>
      </div>

      <div className="panel page-panel">
        <div className="panel-form">
          <h2>Add new event</h2>
          <form onSubmit={handleSubmit} className="form-grid">
            <label>
              Event name
              <input name="name" value={formValues.name} onChange={handleChange} placeholder="e.g. Beauty Workshop" />
            </label>
            <label>
              Date
              <input name="date" type="date" value={formValues.date} onChange={handleChange} />
            </label>
            <label>
              Venue
              <input name="venue" value={formValues.venue} onChange={handleChange} placeholder="e.g. Studio A" />
            </label>
            <label>
              Organizer name
              <input name="organizer" value={formValues.organizer} onChange={handleChange} placeholder="e.g. Swati Tyagi" />
            </label>
            <button type="submit" className="button button--primary">Add Event</button>
          </form>
        </div>

        <div className="panel-table">
          <div className="table-headline">
            <h2>Event list</h2>
            <p>Events render dynamically using .map()</p>
          </div>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Event</th>
                  <th>Date</th>
                  <th>Venue</th>
                  <th>Organizer</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {events.map((event) => (
                  <tr key={event.id}>
                    <td>{event.name}</td>
                    <td>{event.date}</td>
                    <td>{event.venue}</td>
                    <td>{event.organizer}</td>
                    <td>
                      <span className={`status-chip status-chip--${event.status.toLowerCase()}`}>
                        {event.status}
                      </span>
                    </td>
                    <td className="actions-cell">
                      <button type="button" className="button button--small" onClick={() => onDeleteEvent(event.id)}>
                        Delete
                      </button>
                      {event.status === 'Upcoming' && (
                        <button type="button" className="button button--secondary button--small" onClick={() => onMarkCompleted(event.id)}>
                          Mark Completed
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
                {events.length === 0 && (
                  <tr>
                    <td colSpan="6" className="empty-state">No events added yet.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Events
