
import { useEffect, useState } from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import API from '../services/api'

function AdminDashboard() {
  const { user } = useAuth()

  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await API.get('/admin/stats')
        setStats(response.data.stats)
      } catch (err) {
        setError(
          err.response?.data?.message || 'Unable to load dashboard'
        )
      } finally {
        setLoading(false)
      }
    }

    if (user?.role === 'admin') {
      fetchStats()
    } else {
      setLoading(false)
    }
  }, [user])

  if (!user || user.role !== 'admin') {
    return <Navigate to="/" replace />
  }

  if (loading) {
    return <h4 className="text-center mt-5">Loading dashboard...</h4>
  }

  if (error) {
    return <div className="alert alert-danger m-5">{error}</div>
  }

  const cards = [
    {
      title: 'Total Students',
      value: stats?.totalStudents,
      color: 'primary'
    },
    {
      title: 'Total Admins',
      value: stats?.totalAdmins,
      color: 'secondary'
    },
    {
      title: 'Opportunities',
      value: stats?.totalOpportunities,
      color: 'success'
    },
    {
      title: 'Applications',
      value: stats?.totalApplications,
      color: 'info'
    },
    {
      title: 'Pending Applications',
      value: stats?.pendingApplications,
      color: 'warning'
    }
  ]

  return (
    <div className="container mt-5 mb-5">
      <h2 className="mb-2">Admin Dashboard</h2>
      <p className="text-muted mb-4">
        Welcome to CampusConnect administration.
      </p>

      <div className="row">
        {cards.map((card) => (
          <div className="col-md-6 col-lg-4 mb-4" key={card.title}>
            <div className={`card shadow-sm border-${card.color} h-100`}>
              <div className="card-body">
                <h6 className="text-muted">{card.title}</h6>
                <h2 className={`text-${card.color}`}>
                  {card.value ?? 0}
                </h2>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default AdminDashboard
