import { useState } from 'react'

function Participants({ participants, events, onAddParticipant, onDeleteParticipant }) {
  const [formValues, setFormValues] = useState({ name: '', email: '', eventId: events[0]?.id || '' })

  function handleChange(event) {
    const { name, value } = event.target
    setFormValues((current) => ({ ...current, [name]: value }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    const { name, email, eventId } = formValues
    if (!name || !email || !eventId) return

    const selectedEvent = events.find((item) => item.id === eventId)
    if (!selectedEvent) return

    onAddParticipant({
      ...formValues,
      email: email.trim(),
      eventName: selectedEvent.name,
    })

    setFormValues({ name: '', email: '', eventId: events[0]?.id || '' })
  }

  return (
    <section className="page page-participants">
      <div className="page-title">
        <div>
          <p className="eyebrow">Participants Module</p>
          <h1>Manage Registrations</h1>
          <p className="subtitle">Register participants for events and manage the attendee list.</p>
        </div>
      </div>

      <div className="panel page-panel">
        <div className="panel-form">
          <h2>Add participant</h2>
          <form onSubmit={handleSubmit} className="form-grid">
            <label>
              Participant name
              <input name="name" value={formValues.name} onChange={handleChange} placeholder="e.g. Anjali Sharma" />
            </label>
            <label>
              Email ID
              <input name="email" type="email" value={formValues.email} onChange={handleChange} placeholder="e.g. anjali@example.com" />
            </label>
            <label>
              Event name
              <select name="eventId" value={formValues.eventId} onChange={handleChange}>
                <option value="" disabled>Select event</option>
                {events.map((event) => (
                  <option key={event.id} value={event.id}>
                    {event.name}
                  </option>
                ))}
              </select>
            </label>
            <button type="submit" className="button button--primary">Add Participant</button>
          </form>
        </div>

        <div className="panel-table">
          <div className="table-headline">
            <h2>Participant list</h2>
            <p>Participants render dynamically using .map()</p>
          </div>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Participant</th>
                  <th>Email</th>
                  <th>Event</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {participants.map((participant) => (
                  <tr key={participant.id}>
                    <td>{participant.name}</td>
                    <td>{participant.email}</td>
                    <td>{participant.eventName}</td>
                    <td>
                      <button type="button" className="button button--small" onClick={() => onDeleteParticipant(participant.id)}>
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
                {participants.length === 0 && (
                  <tr>
                    <td colSpan="4" className="empty-state">No participants registered yet.</td>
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

export default Participants
