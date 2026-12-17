
import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import API from '../services/api'

function Apply() {
  const { id } = useParams()

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    college: '',
    branch: '',
    year: '',
    skills: '',
    resume: null
  })

  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  function handleChange(e) {
    const { name, value, files } = e.target

    setFormData({
      ...formData,
      [name]: files ? files[0] : value
    })
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const applicationData = {
        fullName: formData.fullName,
        email: formData.email,
        skills: formData.skills
          .split(',')
          .map(skill => skill.trim())
          .filter(Boolean),
        resume: formData.resume?.name || ''
      }

      const response = await API.post(
        `/applications/${id}`,
        applicationData
      )

      if (response.data.success) {
        setSubmitted(true)
      } else {
        setError(response.data.message || 'Application submission failed')
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Unable to submit application. Please try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  if (submitted) {
    return (
      <div className="container py-5 text-center">
        <h2 className="text-success">
          Application Submitted!
        </h2>

        <p>Your application has been saved successfully.</p>

        <Link to="/my-applications" className="btn btn-primary me-2">
          View My Applications
        </Link>

        <Link to="/opportunities" className="btn btn-outline-primary">
          Explore More Opportunities
        </Link>
      </div>
    )
  }

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-7">

          <div className="card border-0 shadow-sm">
            <div className="card-body p-4 p-md-5">

              <h2 className="fw-bold mb-2">
                Apply for Opportunity
              </h2>

              <p className="text-secondary mb-4">
                Opportunity ID: {id}
              </p>

              {error && (
                <div className="alert alert-danger">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit}>

                <div className="mb-3">
                  <label className="form-label">Full Name</label>
                  <input
                    type="text"
                    name="fullName"
                    className="form-control"
                    value={formData.fullName}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Email</label>
                  <input
                    type="email"
                    name="email"
                    className="form-control"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">College</label>
                  <input
                    type="text"
                    name="college"
                    className="form-control"
                    value={formData.college}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Branch</label>
                  <input
                    type="text"
                    name="branch"
                    className="form-control"
                    value={formData.branch}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Year of Study</label>
                  <select
                    name="year"
                    className="form-select"
                    value={formData.year}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select Year</option>
                    <option value="1st Year">1st Year</option>
                    <option value="2nd Year">2nd Year</option>
                    <option value="3rd Year">3rd Year</option>
                    <option value="4th Year">4th Year</option>
                  </select>
                </div>

                <div className="mb-3">
                  <label className="form-label">Skills</label>
                  <textarea
                    name="skills"
                    className="form-control"
                    rows="3"
                    value={formData.skills}
                    onChange={handleChange}
                    placeholder="Example: Python, React, SQL"
                    required
                  />
                </div>

                <div className="mb-4">
                  <label className="form-label">
                    Upload Resume (PDF)
                  </label>

                  <input
                    type="file"
                    name="resume"
                    className="form-control"
                    accept=".pdf"
                    onChange={handleChange}
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="btn btn-primary w-100"
                  disabled={loading}
                >
                  {loading ? 'Submitting...' : 'Submit Application'}
                </button>

              </form>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}

export default Apply
