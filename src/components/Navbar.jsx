import { NavLink } from 'react-router-dom'

function Navbar() {
  return (
    <header className="app-header">
      <div className="brand">Event Manager</div>
      <nav className="nav-links">
        <NavLink to="/" end>
          Dashboard
        </NavLink>
        <NavLink to="/events">Events</NavLink>
        <NavLink to="/participants">Participants</NavLink>
      </nav>
    </header>
  )
}

export default Navbar
