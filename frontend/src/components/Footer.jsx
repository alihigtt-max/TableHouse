import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="row gy-4">
          <div className="col-md-5">
            <Link className="footer-brand" to="/">TableHouse</Link>
            <p>12 Garden Street, City Centre</p>
          </div>
          <div className="col-6 col-md-4">
            <h2>Opening hours</h2>
            <p>Monday – Sunday</p>
            <p>12:00 – 22:00</p>
          </div>
          <div className="col-6 col-md-3">
            <h2>Guest links</h2>
            <Link to="/">Home</Link>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </div>
        </div>
        <div className="footer-bottom">© 2026 TableHouse Restaurant</div>
      </div>
    </footer>
  );
}

export default Footer;
