import { Link } from 'react-router-dom'

function NavBar() {
  return (
    <nav className="bg-dark py-3">
      <div className="container d-flex flex-wrap justify-content-between gap-3">
        <strong className="text-white">TableHouse</strong>
        <div className="d-flex gap-3">
          <Link className="text-white" to="/">Home</Link>
          <Link className="text-white" to="/login">Login</Link>
          <Link className="text-white" to="/register">Register</Link>
        </div>
      </div>
    </nav>
  )
}

export default NavBar
