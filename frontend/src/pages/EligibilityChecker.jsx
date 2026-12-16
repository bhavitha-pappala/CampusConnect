
import { useState } from 'react'
import API from '../services/api'

function EligibilityChecker() {
  const [year, setYear] = useState('2')
  const [branch, setBranch] = useState('CSE AI ML')
  const [requiredYear, setRequiredYear] = useState('0')
  const [branches, setBranches] = useState('')
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const checkEligibility = async () => {
    setLoading(true)
    setError('')
    setResult(null)

    try {
      const response = await API.post('/ai/check-eligibility', {
        studentYear: Number(year),
        studentBranch: branch,
        requiredYear: Number(requiredYear),
        eligibleBranches: branches
          .split(',')
          .map(item => item.trim())
          .filter(Boolean)
      })
      setResult(response.data)
    } catch (err) {
      setError(err.response?.data?.message || 'Eligibility check failed.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container mt-4">
      <h2>Opportunity Eligibility Checker</h2>
      <p>Enter your academic details and the opportunity requirements.</p>

      <div className="card p-4">
        <label className="form-label">Your Academic Year</label>
        <select className="form-select mb-3" value={year}
          onChange={e => setYear(e.target.value)}>
          <option value="1">1st Year</option>
          <option value="2">2nd Year</option>
          <option value="3">3rd Year</option>
          <option value="4">4th Year</option>
        </select>

        <label className="form-label">Your Branch</label>
        <input className="form-control mb-3" value={branch}
          onChange={e => setBranch(e.target.value)} />

        <label className="form-label">Minimum Required Year (0 = Any)</label>
        <select className="form-select mb-3" value={requiredYear}
          onChange={e => setRequiredYear(e.target.value)}>
          <option value="0">Any Year</option>
          <option value="1">1st Year</option>
          <option value="2">2nd Year</option>
          <option value="3">3rd Year</option>
          <option value="4">4th Year</option>
        </select>

        <label className="form-label">Eligible Branches</label>
        <input className="form-control mb-3" value={branches}
          onChange={e => setBranches(e.target.value)}
          placeholder="CSE AI ML, CSE, IT (leave blank for any branch)" />

        <button className="btn btn-primary" onClick={checkEligibility}
          disabled={loading || !branch.trim()}>
          {loading ? 'Checking...' : 'Check Eligibility'}
        </button>
      </div>

      {error && <div className="alert alert-danger mt-3">{error}</div>}

      {result && (
        <div className="card p-4 mt-3">
          <h4>Eligibility Result</h4>
          <h3 className={result.eligible ? 'text-success' : 'text-danger'}>
            {result.eligible ? 'Eligible' : 'Not Eligible'}
          </h3>
          <ul>
            {result.reasons.map((reason, index) => (
              <li key={index}>{reason}</li>
            ))}
          </ul>
          <small className="text-muted">
            This result checks only the criteria entered above.
          </small>
        </div>
      )}
    </div>
  )
}

export default EligibilityChecker
