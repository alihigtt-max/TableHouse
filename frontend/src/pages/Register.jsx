import { useState } from 'react'
import { Link } from 'react-router-dom'

function Register() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setMessage('')

    if (name.trim().length < 2) {
      setError('Please enter a name with at least 2 characters.')
      return
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match.')
      return
    }

    setMessage('Online registration is not available yet. Please try again later.')
  }

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-12 col-md-8 col-lg-5">
          <div className="card border-0 shadow-sm">
            <div className="card-body p-4 p-md-5">
              <h1 className="h2 fw-bold">Create an account</h1>
              <p className="text-secondary mb-4">Join us at TableHouse.</p>
              {error && <div className="alert alert-danger" role="alert">{error}</div>}
              {message && <div className="alert alert-info" role="status">{message}</div>}
              <form onSubmit={handleSubmit} onChange={() => { setError(''); setMessage('') }}>
                <div className="mb-3">
                  <label className="form-label" htmlFor="registerName">Name</label>
                  <input
                    className="form-control" id="registerName" name="name" type="text"
                    autoComplete="name" value={name} required minLength={2} maxLength={100}
                    onChange={(event) => setName(event.target.value)}
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label" htmlFor="registerEmail">Email</label>
                  <input
                    className="form-control" id="registerEmail" name="email" type="email"
                    autoComplete="email" value={email} required maxLength={254}
                    onChange={(event) => setEmail(event.target.value)}
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label" htmlFor="registerPassword">Password</label>
                  <input
                    className="form-control" id="registerPassword" name="password" type="password"
                    autoComplete="new-password" value={password} required minLength={8}
                    aria-describedby="passwordHelp" onChange={(event) => setPassword(event.target.value)}
                  />
                  <div className="form-text" id="passwordHelp">Use at least 8 characters.</div>
                </div>
                <div className="mb-4">
                  <label className="form-label" htmlFor="confirmPassword">Confirm password</label>
                  <input
                    className="form-control" id="confirmPassword" name="confirmPassword" type="password"
                    autoComplete="new-password" value={confirmPassword} required minLength={8}
                    onChange={(event) => setConfirmPassword(event.target.value)}
                  />
                </div>
                <button className="btn btn-success w-100" type="submit">Register</button>
              </form>
              <p className="text-center mt-4 mb-0">Already have an account? <Link to="/login" className="text-success">Login</Link></p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Register
