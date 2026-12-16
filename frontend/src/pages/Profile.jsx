
import { useEffect, useState } from 'react'
import API from '../services/api'

function Profile() {
  const [profile, setProfile] = useState({
    name: '',
    email: '',
    college: '',
    branch: '',
    year: '',
    role: '',
    skills: []
  })

  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await API.get('/profile')
        setProfile(response.data.user)
      } catch (err) {
        setError(
          err.response?.data?.message || 'Unable to load profile'
        )
      } finally {
        setLoading(false)
      }
    }

    fetchProfile()
  }, [])

  const handleChange = (e) => {
    const { name, value } = e.target

    setProfile((previous) => ({
      ...previous,
      [name]: value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    setError('')
    setMessage('')

    try {
      const response = await API.put('/profile', {
        name: profile.name,
        college: profile.college,
        branch: profile.branch,
        year: Number(profile.year),
        skills: Array.isArray(profile.skills)
          ? profile.skills
          : profile.skills.split(',').map(skill => skill.trim()).filter(Boolean)
      })

      setProfile(response.data.user)
      setMessage('Profile updated successfully!')
    } catch (err) {
      setError(
        err.response?.data?.message || 'Unable to update profile'
      )
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return <h4 className="text-center mt-5">Loading profile...</h4>
  }

  return (
    <div className="container mt-5 mb-5">
      <div className="card shadow p-4 mx-auto" style={{ maxWidth: '650px' }}>
        <h2 className="text-center mb-4">My Profile</h2>

        {error && <div className="alert alert-danger">{error}</div>}
        {message && <div className="alert alert-success">{message}</div>}

        <form onSubmit={handleSubmit}>
          <label className="form-label">Name</label>
          <input
            className="form-control mb-3"
            name="name"
            value={profile.name || ''}
            onChange={handleChange}
            required
          />

          <label className="form-label">Email</label>
          <input
            className="form-control mb-3"
            value={profile.email || ''}
            disabled
          />

          <label className="form-label">College</label>
          <input
            className="form-control mb-3"
            name="college"
            value={profile.college || ''}
            onChange={handleChange}
            required
          />

          <label className="form-label">Branch</label>
          <input
            className="form-control mb-3"
            name="branch"
            value={profile.branch || ''}
            onChange={handleChange}
            required
          />

          <label className="form-label">Year</label>
          <input
            type="number"
            className="form-control mb-3"
            name="year"
            min="1"
            max="5"
            value={profile.year || ''}
            onChange={handleChange}
            required
          />

          <label className="form-label">Skills</label>
          <input
            className="form-control mb-3"
            name="skills"
            value={
              Array.isArray(profile.skills)
                ? profile.skills.join(', ')
                : profile.skills || ''
            }
            onChange={handleChange}
            placeholder="Python, Java, HTML, CSS"
          />

          <p><strong>Role:</strong> {profile.role}</p>

          <button
            type="submit"
            className="btn btn-primary w-100"
            disabled={saving}
          >
            {saving ? 'Saving...' : 'Update Profile'}
          </button>
        </form>
      </div>
    </div>
  )
}

export default Profile
