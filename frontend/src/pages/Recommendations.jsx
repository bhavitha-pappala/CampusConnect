
import { useEffect, useState } from 'react'
import API from '../services/api'

function Recommendations() {
  const [recommendations, setRecommendations] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const getRecommendations = async () => {
      try {
        // Get student profile
        const profileResponse = await API.get('/profile')

        const studentSkills = profileResponse.data.user.skills || []

        console.log('Student skills:', studentSkills)

        // Get all opportunities
        const response = await API.get('/opportunities')

        const opportunities = response.data.opportunities || response.data

        // Get AI recommendations
        const result = await API.post('/ai/recommend', {
          studentSkills,
          opportunities
        })

        setRecommendations(result.data.recommendations || [])

      } catch (err) {
        console.error('Recommendation error:', err.response?.data || err.message)
        setError('Unable to load recommendations.')
      } finally {
        setLoading(false)
      }
    }

    getRecommendations()
  }, [])

  if (loading) {
    return <p className="text-center mt-5">Loading recommendations...</p>
  }

  if (error) {
    return <p className="text-danger text-center mt-5">{error}</p>
  }

  return (
    <div className="container mt-4">
      <h2>AI Recommended Opportunities</h2>
      <p>Opportunities matched with your skills.</p>

      {recommendations.length === 0 ? (
        <p>No recommendations available. Update your profile skills.</p>
      ) : (
        <div className="row">
          {recommendations.map((item, index) => (
            <div className="col-md-6 mb-3" key={item._id || index}>
              <div className="card p-3 h-100">
                <h5>{item.title}</h5>
                <p>{item.company}</p>
                <p>
                  Match Score: <strong>{item.matchScore}%</strong>
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Recommendations
