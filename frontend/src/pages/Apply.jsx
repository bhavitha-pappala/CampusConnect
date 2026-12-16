
import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'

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

  function handleChange(e) {
    const { name, value, files } = e.target

    setFormData({
      ...formData,
      [name]: files ? files[0] : value
    })
  }

  function handleSubmit(e) {
    e.preventDefault()
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="container py-5 text-center">
        <h2 className="text-success">Application Submitted!</h2>
        <p>Your application has been received successfully.</p>
        <Link to="/opportunities" className="btn btn-primary">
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
                  <label className="form-label">Upload Resume (PDF)</label>
                  <input
                    type="file"
                    name="resume"
                    className="form-control"
                    accept=".pdf"
                    onChange={handleChange}
                    required
                  />
                </div>

                <button type="submit" className="btn btn-primary w-100">
                  Submit Application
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
