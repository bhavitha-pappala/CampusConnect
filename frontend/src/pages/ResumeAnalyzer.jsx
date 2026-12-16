
import { useState } from 'react'
import API from '../services/api'

function ResumeAnalyzer() {
  const [file, setFile] = useState(null)
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleUpload = async () => {
    if (!file) {
      setError('Please select a PDF resume.')
      return
    }

    setLoading(true)
    setError('')
    setResult(null)

    try {
      const formData = new FormData()
      formData.append('resume', file)

      const response = await API.post('/resume/analyze', formData)
      setResult(response.data)
    } catch (err) {
      setError(
        err.response?.data?.message ||
        err.response?.data?.detail ||
        'Unable to analyze resume.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container mt-4">
      <h2>AI Resume Analyzer</h2>
      <p>Upload your resume to identify your technical skills.</p>

      <div className="card p-4 mb-4">
        <label className="form-label fw-bold">
          Select your PDF resume
        </label>

        <input
          type="file"
          className="form-control"
          accept=".pdf,application/pdf"
          onChange={(e) => {
            setFile(e.target.files[0] || null)
            setResult(null)
            setError('')
          }}
        />

        <small className="text-muted mt-2">
          Maximum file size: 5 MB
        </small>

        <button
          className="btn btn-primary mt-3"
          onClick={handleUpload}
          disabled={loading || !file}
        >
          {loading ? 'Analyzing...' : 'Analyze Resume'}
        </button>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      {result && (
        <div className="card p-4">
          <h4>Resume Analysis Results</h4>

          <p>
            <strong>Total Skills Detected:</strong> {result.totalSkills}
          </p>

          <h5>Detected Technical Skills</h5>

          {result.detectedSkills.length > 0 ? (
            <div>
              {result.detectedSkills.map((skill) => (
                <span className="badge bg-success me-2 mb-2" key={skill}>
                  {skill}
                </span>
              ))}
            </div>
          ) : (
            <p>No technical skills detected.</p>
          )}

          <h5 className="mt-3">Suggestions</h5>
          <ul>
            {result.suggestions.map((suggestion, index) => (
              <li key={index}>{suggestion}</li>
            ))}
          </ul>

          <p className="text-muted">
            Extracted text length: {result.extractedTextLength} characters
          </p>
        </div>
      )}
    </div>
  )
}

export default ResumeAnalyzer
