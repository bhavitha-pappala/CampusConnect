
import { useState } from 'react'
import { registerUser } from '../services/authService'

function Register() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    college: '',
    branch: '',
    year: '',
    skills: ''
  })

  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setMessage('')
    setError('')

    try {
      const data = await registerUser({
        ...formData,
        year: Number(formData.year),
        skills: formData.skills
          .split(',')
          .map(skill => skill.trim())
          .filter(Boolean)
      })

      setMessage(data.message || 'Registration successful!')
    } catch (err) {
      setError(
        err.response?.data?.message || 'Registration failed'
      )
    }
  }

  return (
    <div className="container mt-5" style={{ maxWidth: '600px' }}>
      <h2 className="text-center mb-4">Create Your Account</h2>

      {message && <div className="alert alert-success">{message}</div>}
      {error && <div className="alert alert-danger">{error}</div>}

      <form onSubmit={handleSubmit}>
        <input className="form-control mb-3" name="name" placeholder="Full Name" value={formData.name} onChange={handleChange} required />

        <input className="form-control mb-3" type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} required />

        <input className="form-control mb-3" type="password" name="password" placeholder="Password" value={formData.password} onChange={handleChange} required />

        <input className="form-control mb-3" name="college" placeholder="College Name" value={formData.college} onChange={handleChange} required />

        <input className="form-control mb-3" name="branch" placeholder="Branch (e.g. CSE AI & ML)" value={formData.branch} onChange={handleChange} required />

        <input className="form-control mb-3" type="number" name="year" placeholder="Year of Study" min="1" max="4" value={formData.year} onChange={handleChange} required />

        <input className="form-control mb-3" name="skills" placeholder="Skills (comma separated)" value={formData.skills} onChange={handleChange} />

        <button className="btn btn-primary w-100" type="submit">
          Register
        </button>
      </form>
    </div>
  )
}

export default Register
