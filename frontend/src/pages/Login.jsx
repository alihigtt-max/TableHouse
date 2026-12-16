import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import "./Auth.css";

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function handleLogin(event) {
    event.preventDefault();
    setError("");

    if (!import.meta.env.VITE_API_URL) {
      setError("Sign in is currently unavailable.");
      return;
    }

    axios
      .post(
        `${import.meta.env.VITE_API_URL}/auth/login`,
        { email, password },
        { withCredentials: true }
      )
      .then(() => navigate("/"))
      .catch(() => setError("Could not sign in. Check your details and try again."));
  }

  return (
    <div className="auth-layout">
      <div className="auth-visual">
        <span className="eyebrow">TableHouse</span>
        <h1>Good to have you back.</h1>
        <p>12 Garden Street · Daily 12:00 – 22:00</p>
      </div>

      <div className="auth-right">
        <form className="auth-card" onSubmit={handleLogin}>
          <span className="eyebrow">Welcome back</span>
          <h2>Sign in</h2>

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
            placeholder="Enter your password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {error && <p className="text-danger mt-3 mb-0" role="alert">{error}</p>}

          <button className="primary-btn" type="submit">
            Sign in
          </button>

          <p className="auth-footer">
            Don't have an account? <Link to="/register">Create account</Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Login;
