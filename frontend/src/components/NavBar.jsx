import { Link } from "react-router-dom";

function NavBar() {
  return (
    <nav className="py-3">
      <div className="container d-flex flex-wrap justify-content-between align-items-center gap-2">
        <strong>TableHouse</strong>
        <div className="d-flex gap-3">
          <Link to="/">Home</Link>
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
        </div>
      </div>
    </nav>
  );
}

export default NavBar;
