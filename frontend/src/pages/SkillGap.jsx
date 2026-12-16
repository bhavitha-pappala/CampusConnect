
import { useEffect, useState } from 'react'
import API from '../services/api'

function SkillGap() {
  const [skills, setSkills] = useState([])
  const [opportunities, setOpportunities] = useState([])
  const [selected, setSelected] = useState('')
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const loadData = async () => {
      try {
        const profile = await API.get('/profile')
        const opportunityData = await API.get('/opportunities')

        setSkills(profile.data.user.skills || [])
        setOpportunities(
          opportunityData.data.opportunities || opportunityData.data
        )
      } catch {
        setError('Unable to load profile or opportunities.')
      }
    }
    loadData()
  }, [])

  const analyze = async () => {
    const opportunity = opportunities.find(o => o._id === selected)

    if (!opportunity) return

    setLoading(true)
    setError('')
    setResult(null)

    try {
      const response = await API.post('/ai/skill-gap', {
        studentSkills: skills,
        requiredSkills: opportunity.skillsRequired || []
      })
      setResult(response.data)
    } catch (err) {
      setError(err.response?.data?.message || 'Analysis failed.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container mt-4">
      <h2>AI Skill Gap Analyzer</h2>
      <p>Compare your skills with an opportunity's requirements.</p>

      <div className="card p-4">
        <label className="form-label">Select Opportunity</label>

        <select
          className="form-select"
          value={selected}
          onChange={e => {
            setSelected(e.target.value)
            setResult(null)
          }}
        >
          <option value="">Choose an opportunity</option>
          {opportunities.map(item => (
            <option key={item._id} value={item._id}>
              {item.title} - {item.company}
            </option>
          ))}
        </select>

        <p className="mt-3">
          <strong>Your profile skills:</strong> {skills.join(', ') || 'None added'}
        </p>

        <button
          className="btn btn-primary mt-2"
          onClick={analyze}
          disabled={!selected || loading}
        >
          {loading ? 'Analyzing...' : 'Analyze Skill Gap'}
        </button>
      </div>

      {error && <div className="alert alert-danger mt-3">{error}</div>}

      {result && (
        <div className="card p-4 mt-4">
          <h4>Skill Gap Results</h4>
          <h3 className="text-primary">
            {result.matchPercentage}% Skill Match
          </h3>

          <h5 className="mt-3">Matched Skills</h5>
          <p>{result.matchedSkills.join(', ') || 'None'}</p>

          <h5>Skills to Learn</h5>
          <p>{result.missingSkills.join(', ') || 'No missing skills!'}</p>

          <h5>Suggestions</h5>
          <ul>
            {result.suggestions.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}

export default SkillGap
