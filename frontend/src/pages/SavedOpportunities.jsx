
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import API from '../services/api'

function SavedOpportunities() {
  const [saved, setSaved] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const fetchSaved = async () => {
    try {
      const response = await API.get('/saved-opportunities')
      setSaved(
        response.data.savedOpportunities ||
        response.data.saved ||
        []
      )
    } catch (err) {
      setError(
        err.response?.data?.message || 'Unable to load saved opportunities'
      )
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchSaved()
  }, [])

  const removeSaved = async (id) => {
    try {
      await API.delete(`/saved-opportunities/${id}`)
      setSaved((previous) =>
        previous.filter((item) => {
          const opportunity = item.opportunity || item
          return opportunity._id !== id
        })
      )
    } catch (err) {
      alert(err.response?.data?.message || 'Unable to remove saved opportunity')
    }
  }

  if (loading) {
    return <h4 className="text-center mt-5">Loading saved opportunities...</h4>
  }

  if (error) {
    return <div className="alert alert-danger m-5">{error}</div>
  }

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">Saved Opportunities</h2>

      {saved.length === 0 ? (
        <p className="text-center text-muted">
          You haven't saved any opportunities yet.
        </p>
      ) : (
        <div className="row">
          {saved.map((item) => {
            const opportunity = item.opportunity || item

            return (
              <div className="col-md-6 col-lg-4 mb-4" key={item._id}>
                <div className="card shadow-sm h-100">
                  <div className="card-body">
                    <h5>{opportunity.title}</h5>
                    <p className="text-muted">{opportunity.company}</p>
                    <p>{opportunity.type}</p>

                    <Link
                      to={`/opportunities/${opportunity._id}`}
                      className="btn btn-primary me-2"
                    >
                      View Details
                    </Link>

                    <button
                      className="btn btn-outline-danger mt-2"
                      onClick={() => removeSaved(opportunity._id)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

export default SavedOpportunities
