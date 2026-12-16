
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import API from '../services/api'

function Opportunities() {
  const [opportunities, setOpportunities] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [selectedType, setSelectedType] = useState('All')

  useEffect(() => {
    const fetchOpportunities = async () => {
      try {
        const response = await API.get('/opportunities')
        setOpportunities(response.data.opportunities || [])
      } catch (err) {
        setError(
          err.response?.data?.message ||
          'Unable to load opportunities. Please try again.'
        )
      } finally {
        setLoading(false)
      }
    }

    fetchOpportunities()
  }, [])

  const filteredOpportunities = opportunities.filter((item) => {
    const matchesSearch =
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.company.toLowerCase().includes(search.toLowerCase())

    const matchesType =
      selectedType === 'All' || item.type === selectedType

    return matchesSearch && matchesType
  })

  if (loading) {
    return <h4 className="text-center mt-5">Loading opportunities...</h4>
  }

  if (error) {
    return <div className="alert alert-danger m-5">{error}</div>
  }

  return (
    <div className="container mt-5 mb-5">
      <h2 className="text-center mb-4">Explore Opportunities</h2>

      <input
        type="text"
        className="form-control mb-3"
        placeholder="Search by title or company..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <select
        className="form-select mb-4"
        value={selectedType}
        onChange={(e) => setSelectedType(e.target.value)}
      >
        <option value="All">All Opportunities</option>
        <option value="Internship">Internship</option>
        <option value="Hackathon">Hackathon</option>
        <option value="Workshop">Workshop</option>
        <option value="Competition">Competition</option>
        <option value="Placement">Placement</option>
      </select>

      <div className="row">
        {filteredOpportunities.length > 0 ? (
          filteredOpportunities.map((item) => (
            <div className="col-md-6 col-lg-4 mb-4" key={item._id}>
              <div className="card h-100 shadow-sm">
                <div className="card-body">
                  <span className="badge bg-primary mb-2">
                    {item.type}
                  </span>

                  <h5 className="card-title">{item.title}</h5>

                  <p className="text-muted">{item.company}</p>

                  <p>{item.description}</p>

                  <p><strong>Location:</strong> {item.location}</p>
                  <p><strong>Mode:</strong> {item.mode}</p>
                  <p><strong>Stipend:</strong> {item.stipend}</p>

                  <Link
                    to={`/opportunities/${item._id}`}
                    className="btn btn-primary"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          ))
        ) : (
          <h5 className="text-center text-muted">
            No opportunities found.
          </h5>
        )}
      </div>
    </div>
  )
}

export default Opportunities
