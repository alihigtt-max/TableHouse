import { Link } from 'react-router-dom'

function Login() {
  function handleSubmit(event) {
    event.preventDefault()
    alert('Login is not available yet.')
  }

  return (
    <div className="container py-5">
      <div className="col-md-6 mx-auto">
        <h1 className="mb-4">Login</h1>
        <form onSubmit={handleSubmit}>
          <label className="form-label" htmlFor="email">Email</label>
          <input className="form-control mb-3" id="email" name="email" type="email" required />

          <label className="form-label" htmlFor="password">Password</label>
          <input className="form-control mb-3" id="password" name="password" type="password" required />

          <button className="btn btn-success" type="submit">Login</button>
        </form>
        <p className="mt-3">New here? <Link to="/register">Register</Link></p>
      </div>
    </div>
  )
}

export default Login
