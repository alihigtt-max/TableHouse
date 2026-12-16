import { useState } from 'react'
import { Link } from 'react-router-dom'

function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    setMessage('Online login is not available yet. Please try again later.')
  }

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-12 col-md-8 col-lg-5">
          <div className="card border-0 shadow-sm">
            <div className="card-body p-4 p-md-5">
              <h1 className="h2 fw-bold">Welcome back</h1>
              <p className="text-secondary mb-4">Login to your TableHouse account.</p>
              {message && <div className="alert alert-info" role="status">{message}</div>}
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label" htmlFor="loginEmail">Email</label>
                  <input
                    className="form-control" id="loginEmail" name="email" type="email"
                    autoComplete="email" value={email} required maxLength={254}
                    onChange={(event) => { setEmail(event.target.value); setMessage('') }}
                  />
                </div>
                <div className="mb-4">
                  <label className="form-label" htmlFor="loginPassword">Password</label>
                  <input
                    className="form-control" id="loginPassword" name="password" type="password"
                    autoComplete="current-password" value={password} required
                    onChange={(event) => { setPassword(event.target.value); setMessage('') }}
                  />
                </div>
                <button className="btn btn-success w-100" type="submit">Login</button>
              </form>
              <p className="text-center mt-4 mb-0">New here? <Link to="/register" className="text-success">Create an account</Link></p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login
