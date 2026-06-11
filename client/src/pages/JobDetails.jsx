import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import api from '../services/api'

export default function JobDetails() {
  const { id } = useParams()
  const [job, setJob] = useState(null)
  const [cover, setCover] = useState('')
  const [loading, setLoading] = useState(true)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchJob = async () => {
      setLoading(true)
      setError('')
      try {
        const res = await api.get(`/jobs/${id}`)
        setJob(res.data)
      } catch (err) {
        setError('Unable to load job details. Please try again later.')
      } finally {
        setLoading(false)
      }
    }
    fetchJob()
  }, [id])

  const apply = async () => {
    setMessage('')
    setError('')
    try {
      await api.post(`/jobs/${id}/apply`, { coverLetter: cover })
      setMessage('Your application has been submitted successfully.')
    } catch (err) {
      setError(err?.response?.data?.message || 'Failed to submit your application.')
    }
  }

  if (loading) return <div className="container section"><div className="loader">Loading job details...</div></div>

  if (error) return <div className="container section"><div className="alert error">{error}</div></div>

  if (!job) return <div className="container section"><div className="empty-state">Job details not found.</div></div>

  const isCandidate = localStorage.getItem('role') === 'candidate'

  return (
    <div className="container section job-details-page">
      <div className="job-details-card">
        <div className="details-head">
          <div>
            <span className="eyebrow">{job.type || 'Opportunity'}</span>
            <h1>{job.title}</h1>
            <p className="company-name">{job.company} • {job.location}</p>
          </div>
          <div className="salary-pill">{job.salary || 'Competitive'}</div>
        </div>
        <p>{job.description}</p>
        <div className="job-meta-row">
          <span>{job.postedAt || 'Posted recently'}</span>
        </div>
      </div>

      {message && <div className="alert success">{message}</div>}
      {error && <div className="alert error">{error}</div>}

      {isCandidate ? (
        <div className="apply-panel">
          <h2>Apply for this role</h2>
          <textarea
            placeholder="Write a short cover letter"
            value={cover}
            onChange={e => setCover(e.target.value)}
          />
          <button className="button primary" onClick={apply}>Submit application</button>
        </div>
      ) : (
        <div className="info-panel">
          <p>Log in as a candidate to apply for this job instantly.</p>
        </div>
      )}
    </div>
  )
}
