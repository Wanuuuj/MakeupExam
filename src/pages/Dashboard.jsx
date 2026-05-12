function Dashboard({ events, participants }) {
  const totalEvents = events.length
  const upcomingEvents = events.filter((event) => event.status === 'Upcoming').length
  const completedEvents = events.filter((event) => event.status === 'Completed').length
  const totalParticipants = participants.length

  return (
    <section className="page page-dashboard">
      <div className="page-title">
        <div>
          <p className="eyebrow">Overview</p>
          <h1>Event Management Dashboard</h1>
          <p className="subtitle">Monitor events, registrations, and participation in one place.</p>
        </div>
      </div>

      <div className="summary-grid">
        <article className="summary-card summary-card--primary">
          <p>Total Events</p>
          <strong>{totalEvents}</strong>
        </article>
        <article className="summary-card summary-card--accent">
          <p>Upcoming Events</p>
          <strong>{upcomingEvents}</strong>
        </article>
        <article className="summary-card summary-card--success">
          <p>Completed Events</p>
          <strong>{completedEvents}</strong>
        </article>
        <article className="summary-card summary-card--neutral">
          <p>Total Participants</p>
          <strong>{totalParticipants}</strong>
        </article>
      </div>

      <div className="dashboard-panel">
        <div className="panel-block">
          <h2>Latest events</h2>
          <p className="panel-copy">Your latest event list updates automatically as items are added or completed.</p>
          <ul className="dashboard-list">
            {events.slice(0, 5).map((event) => (
              <li key={event.id} className="dashboard-list-item">
                <div>
                  <strong>{event.name}</strong>
                  <span>{event.date} · {event.venue}</span>
                </div>
                <span className={`status-chip status-chip--${event.status.toLowerCase()}`}>
                  {event.status}
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div className="panel-block">
          <h2>Participant summary</h2>
          <p className="panel-copy">Keep track of registrations across all events.</p>
          <div className="participant-summary">
            <div>
              <span className="summary-number">{totalParticipants}</span>
              <p>active registrations</p>
            </div>
            <div>
              <span className="summary-number">{upcomingEvents}</span>
              <p>future events</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Dashboard
