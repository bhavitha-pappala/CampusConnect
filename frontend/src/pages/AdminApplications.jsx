
import { useEffect, useState } from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import API from '../services/api'

function AdminApplications() {
  const { user } = useAuth()

  const [applications, setApplications] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  const fetchApplications = async () => {
    try {
      const response = await API.get('/applications/all')
      setApplications(response.data.applications || [])
    } catch (err) {
      setError(
        err.response?.data?.message || 'Unable to load applications'
      )
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (user?.role === 'admin') {
      fetchApplications()
    }
  }, [user])

  const updateStatus = async (id, status) => {
    setError('')
    setMessage('')

    try {
      await API.patch(`/applications/${id}/status`, { status })

      setMessage('Application status updated successfully!')
      await fetchApplications()
    } catch (err) {
      setError(
        err.response?.data?.message || 'Unable to update status'
      )
    }
  }

  if (!user || user.role !== 'admin') {
    return <Navigate to="/" replace />
  }

  if (loading) {
    return <h4 className="text-center mt-5">Loading applications...</h4>
  }

  return (
    <div className="container mt-5 mb-5">
      <h2 className="mb-4">Manage Applications</h2>

      {message && <div className="alert alert-success">{message}</div>}
      {error && <div className="alert alert-danger">{error}</div>}

      {applications.length === 0 ? (
        <p>No applications received yet.</p>
      ) : (
        <div className="table-responsive">
          <table className="table table-bordered table-hover">
            <thead className="table-dark">
              <tr>
                <th>Student</th>
                <th>Email</th>
                <th>Opportunity</th>
                <th>Company</th>
                <th>Applied Date</th>
                <th>Status</th>
                <th>Update Status</th>
              </tr>
            </thead>

            <tbody>
              {applications.map((application) => (
                <tr key={application._id}>
                  <td>{application.fullName}</td>
                  <td>{application.email}</td>
                  <td>
                    {application.opportunity?.title || 'Opportunity unavailable'}
                  </td>
                  <td>
                    {application.opportunity?.company || 'Not available'}
                  </td>
                  <td>
                    {new Date(application.createdAt).toLocaleDateString()}
                  </td>
                  <td>{application.status}</td>
                  <td>
                    <select
                      className="form-select"
                      value={application.status}
                      onChange={(e) =>
                        updateStatus(application._id, e.target.value)
                      }
                    >
                      <option>Pending</option>
                      <option>Under Review</option>
                      <option>Shortlisted</option>
                      <option>Rejected</option>
                      <option>Accepted</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

export default AdminApplications
