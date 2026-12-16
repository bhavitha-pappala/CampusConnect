
import { useEffect, useState } from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import API from '../services/api'

function AdminOpportunities() {
  const { user } = useAuth()

  const initialForm = {
    title: '',
    company: '',
    description: '',
    type: 'Internship',
    location: '',
    mode: 'Online',
    stipend: '',
    duration: '',
    eligibility: '',
    skillsRequired: ''
  }

  const [form, setForm] = useState(initialForm)
  const [opportunities, setOpportunities] = useState([])
  const [editingId, setEditingId] = useState(null)
  const [loading, setLoading] = useState(true)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const fetchOpportunities = async () => {
    try {
      const response = await API.get('/opportunities')
      setOpportunities(response.data.opportunities || [])
    } catch (err) {
      setError(
        err.response?.data?.message || 'Unable to load opportunities'
      )
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (user?.role === 'admin') {
      fetchOpportunities()
    }
  }, [user])

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setMessage('')

    const opportunityData = {
      ...form,
      skillsRequired: form.skillsRequired
        .split(',')
        .map(skill => skill.trim())
        .filter(Boolean)
    }

    try {
      if (editingId) {
        await API.put(`/opportunities/${editingId}`, opportunityData)
        setMessage('Opportunity updated successfully!')
      } else {
        await API.post('/opportunities', opportunityData)
        setMessage('Opportunity added successfully!')
      }

      setForm(initialForm)
      setEditingId(null)
      await fetchOpportunities()
    } catch (err) {
      setError(
        err.response?.data?.message || 'Unable to save opportunity'
      )
    }
  }

  const handleEdit = (item) => {
    setEditingId(item._id)

    setForm({
      title: item.title || '',
      company: item.company || '',
      description: item.description || '',
      type: item.type || 'Internship',
      location: item.location || '',
      mode: item.mode || 'Online',
      stipend: item.stipend || '',
      duration: item.duration || '',
      eligibility: item.eligibility || '',
      skillsRequired: item.skillsRequired?.join(', ') || ''
    })

    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this opportunity?')) {
      return
    }

    try {
      await API.delete(`/opportunities/${id}`)
      setMessage('Opportunity deleted successfully!')
      await fetchOpportunities()
    } catch (err) {
      setError(
        err.response?.data?.message || 'Unable to delete opportunity'
      )
    }
  }

  const cancelEdit = () => {
    setEditingId(null)
    setForm(initialForm)
  }

  if (!user || user.role !== 'admin') {
    return <Navigate to="/" replace />
  }

  return (
    <div className="container mt-5 mb-5">
      <h2 className="mb-4">Manage Opportunities</h2>

      {message && <div className="alert alert-success">{message}</div>}
      {error && <div className="alert alert-danger">{error}</div>}

      <div className="card shadow-sm p-4 mb-5">
        <h4 className="mb-3">
          {editingId ? 'Edit Opportunity' : 'Add New Opportunity'}
        </h4>

        <form onSubmit={handleSubmit}>
          <input
            className="form-control mb-3"
            name="title"
            placeholder="Opportunity Title"
            value={form.title}
            onChange={handleChange}
            required
          />

          <input
            className="form-control mb-3"
            name="company"
            placeholder="Company Name"
            value={form.company}
            onChange={handleChange}
            required
          />

          <textarea
            className="form-control mb-3"
            name="description"
            placeholder="Description"
            value={form.description}
            onChange={handleChange}
            required
          />

          <select
            className="form-select mb-3"
            name="type"
            value={form.type}
            onChange={handleChange}
          >
            <option>Internship</option>
            <option>Hackathon</option>
            <option>Workshop</option>
            <option>Competition</option>
            <option>Placement</option>
          </select>

          <input
            className="form-control mb-3"
            name="location"
            placeholder="Location"
            value={form.location}
            onChange={handleChange}
          />

          <select
            className="form-select mb-3"
            name="mode"
            value={form.mode}
            onChange={handleChange}
          >
            <option>Online</option>
            <option>Offline</option>
            <option>Hybrid</option>
          </select>

          <input
            className="form-control mb-3"
            name="stipend"
            placeholder="Stipend"
            value={form.stipend}
            onChange={handleChange}
          />

          <input
            className="form-control mb-3"
            name="duration"
            placeholder="Duration"
            value={form.duration}
            onChange={handleChange}
          />

          <input
            className="form-control mb-3"
            name="eligibility"
            placeholder="Eligibility"
            value={form.eligibility}
            onChange={handleChange}
          />

          <input
            className="form-control mb-3"
            name="skillsRequired"
            placeholder="Required Skills (comma separated)"
            value={form.skillsRequired}
            onChange={handleChange}
          />

          <button className="btn btn-primary me-2" type="submit">
            {editingId ? 'Update Opportunity' : 'Add Opportunity'}
          </button>

          {editingId && (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={cancelEdit}
            >
              Cancel
            </button>
          )}
        </form>
      </div>

      <h4 className="mb-3">Existing Opportunities</h4>

      {loading ? (
        <p>Loading opportunities...</p>
      ) : opportunities.length === 0 ? (
        <p>No opportunities available.</p>
      ) : (
        <div className="row">
          {opportunities.map((item) => (
            <div className="col-md-6 col-lg-4 mb-4" key={item._id}>
              <div className="card shadow-sm h-100">
                <div className="card-body">
                  <h5>{item.title}</h5>
                  <p className="text-muted">{item.company}</p>
                  <p>{item.type}</p>

                  <button
                    className="btn btn-warning btn-sm me-2"
                    onClick={() => handleEdit(item)}
                  >
                    Edit
                  </button>

                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => handleDelete(item._id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default AdminOpportunities
