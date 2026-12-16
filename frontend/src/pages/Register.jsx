import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import "./Auth.css";

function Register() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  function handleRegister(event) {
    event.preventDefault();
    setError("");

    if (!name.trim()) {
      setError("Please enter your name.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (!import.meta.env.VITE_API_URL) {
      setError("Registration is currently unavailable.");
      return;
    }

    axios
      .post(
        `${import.meta.env.VITE_API_URL}/auth/register`,
        { name: name.trim(), email, password },
        { withCredentials: true }
      )
      .then(() => navigate("/login"))
      .catch(() => setError("Could not create your account. Please try again."));
  }

  return (
    <div className="auth-layout">
      <div className="auth-visual">
        <span className="eyebrow">TableHouse</span>
        <h1>Gather around our table.</h1>
        <p>12 Garden Street · Daily 12:00 – 22:00</p>
      </div>

      <div className="auth-right">
        <form className="auth-card" onSubmit={handleRegister}>
          <span className="eyebrow">Get started</span>
          <h2>Create your account</h2>

          <label htmlFor="name">Full name</label>
          <input
            id="name"
            type="text"
            placeholder="Your full name"
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <label htmlFor="email">Email address</label>
          <input
            id="email"
            type="email"
            placeholder="Enter your email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            placeholder="Create a password"
            autoComplete="new-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <label htmlFor="confirmPassword">Confirm password</label>
          <input
            id="confirmPassword"
            type="password"
            placeholder="Repeat your password"
            autoComplete="new-password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />

          {error && <p className="text-danger mt-3 mb-0" role="alert">{error}</p>}

          <button className="primary-btn" type="submit">
            Create account
          </button>

          <p className="auth-footer">
            Already have an account? <Link to="/login">Sign in</Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Register;
