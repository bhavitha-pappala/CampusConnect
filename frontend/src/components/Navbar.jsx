
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function Navbar() {
  const { user, logout } = useAuth()

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/">
          CampusConnect
        </Link>

        <div className="navbar-nav ms-auto align-items-center">
          <Link className="nav-link" to="/">Home</Link>

          <Link className="nav-link" to="/opportunities">
            Opportunities
          </Link>

          {user ? (
            <>
              <span className="nav-link text-info">
                Hi, {user.name}
              </span>

              <Link className="nav-link" to="/profile">
                My Profile
              </Link>

              <Link className="nav-link" to="/my-applications">
                My Applications
              </Link>

              <Link className="nav-link" to="/saved-opportunities">
                Saved Opportunities
              </Link>

              <Link className="nav-link" to="/recommendations">
  AI Recommendations
</Link>

<Link className="nav-link" to="/resume-analyzer">
  Resume Analyzer
</Link>

<Link className="nav-link" to="/skill-gap">
  Skill Gap Analyzer
</Link>

<Link className="nav-link" to="/eligibility">
  Eligibility Checker
</Link>

              {user.role === 'admin' && (
  <>
    <Link className="nav-link" to="/admin-dashboard">
      Admin Dashboard
    </Link>

    <Link className="nav-link" to="/admin-opportunities">
      Manage Opportunities
    </Link>
  </>
)}
              <button
                className="btn btn-outline-light btn-sm ms-2"
                onClick={logout}
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link className="nav-link" to="/login">
                Login
              </Link>

              <Link className="btn btn-primary btn-sm ms-2" to="/register">
                Get Started
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}

export default Navbar
