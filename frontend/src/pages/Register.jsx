import { Link } from 'react-router-dom'

function Register() {
  function handleSubmit(event) {
    event.preventDefault()
    if (event.target.password.value !== event.target.confirmPassword.value) {
      alert('Passwords do not match.')
      return
    }
    alert('Registration is not available yet.')
  }

  return (
    <div className="container py-5">
      <div className="col-md-6 mx-auto">
        <h1 className="mb-4">Register</h1>
        <form onSubmit={handleSubmit}>
          <label className="form-label" htmlFor="name">Name</label>
          <input className="form-control mb-3" id="name" name="name" type="text" required />

          <label className="form-label" htmlFor="email">Email</label>
          <input className="form-control mb-3" id="email" name="email" type="email" required />

          <label className="form-label" htmlFor="password">Password</label>
          <input className="form-control mb-3" id="password" name="password" type="password" required />

          <label className="form-label" htmlFor="confirmPassword">Confirm password</label>
          <input className="form-control mb-3" id="confirmPassword" name="confirmPassword" type="password" required />

          <button className="btn btn-success" type="submit">Register</button>
        </form>
        <p className="mt-3">Already have an account? <Link to="/login">Login</Link></p>
      </div>
    </div>
  )
}

export default Register
