
import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import API from '../services/api'
import { useAuth } from '../context/AuthContext'

function OpportunityDetails() {
  const { id } = useParams()
  const { user } = useAuth()

const saveOpportunity = async () => {
  try {
    await API.post(`/saved-opportunities/${id}`)
    alert('Opportunity saved successfully!')
  } catch (err) {
    alert(
      err.response?.data?.message || 'Unable to save opportunity'
    )
  }
}

  const [opportunity, setOpportunity] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchOpportunity = async () => {
      try {
        const response = await API.get(`/opportunities/${id}`)
        setOpportunity(response.data.opportunity)
      } catch (err) {
        setError(
          err.response?.data?.message || 'Unable to load opportunity'
        )
      } finally {
        setLoading(false)
      }
    }

    fetchOpportunity()
  }, [id])

  if (loading) {
    return <h4 className="text-center mt-5">Loading...</h4>
  }

  if (error) {
    return <div className="alert alert-danger m-5">{error}</div>
  }

  if (!opportunity) return null

  return (
    <div className="container mt-5">
      <div className="card shadow p-4">
        <h2>{opportunity.title}</h2>
        <h5 className="text-muted">{opportunity.company}</h5>

        <hr />

        <p><strong>Type:</strong> {opportunity.type}</p>
        <p><strong>Description:</strong> {opportunity.description}</p>
        <p><strong>Location:</strong> {opportunity.location}</p>
        <p><strong>Mode:</strong> {opportunity.mode}</p>
        <p><strong>Stipend:</strong> {opportunity.stipend}</p>
        <p><strong>Duration:</strong> {opportunity.duration}</p>
        <p><strong>Eligibility:</strong> {opportunity.eligibility || 'Not specified'}</p>
        <p><strong>Required Skills:</strong> {opportunity.skillsRequired?.join(', ') || 'Not specified'}</p>
        <p><strong>Status:</strong> {opportunity.status}</p>

        <Link
          to={`/apply/${opportunity._id}`}
          className="btn btn-primary mt-3"
        >
          Apply Now
        </Link>
        {user && (
  <button
    className="btn btn-outline-success mt-3 ms-2"
    onClick={saveOpportunity}
  >
    Save Opportunity
  </button>
)}
      </div>
    </div>
  )
}

export default OpportunityDetails
