
import { useEffect, useState } from 'react'
import API from '../services/api'

function MyApplications() {
  const [applications, setApplications] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const response = await API.get('/applications/my-applications')
        setApplications(response.data.applications || [])
      } catch (err) {
        setError(
          err.response?.data?.message || 'Unable to load applications'
        )
      } finally {
        setLoading(false)
      }
    }

    fetchApplications()
  }, [])

  if (loading) {
    return <h4 className="text-center mt-5">Loading applications...</h4>
  }

  if (error) {
    return <div className="alert alert-danger m-5">{error}</div>
  }

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">My Applications</h2>

      {applications.length === 0 ? (
        <p className="text-center text-muted">
          You haven't applied for any opportunities yet.
        </p>
      ) : (
        <div className="row">
          {applications.map((application) => (
            <div className="col-md-6 mb-4" key={application._id}>
              <div className="card shadow-sm h-100">
                <div className="card-body">
                  <h5>{application.opportunity?.title || 'Opportunity'}</h5>

                  <p className="text-muted">
                    {application.opportunity?.company}
                  </p>

                  <p>
                    <strong>Applied:</strong>{' '}
                    {new Date(application.createdAt).toLocaleDateString()}
                  </p>

                  <p>
                    <strong>Status:</strong>{' '}
                    <span className="badge bg-primary">
                      {application.status}
                    </span>
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default MyApplications
