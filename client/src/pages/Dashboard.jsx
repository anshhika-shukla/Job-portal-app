import React, { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../services/api'
import sampleJobs from '../data/sampleJobs'
import JobCard from '../components/JobCard'

export default function Dashboard() {
  const navigate = useNavigate()
  const role = localStorage.getItem('role')
  const name = localStorage.getItem('name') || 'Professional'
  const [jobs, setJobs] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [applyStatus, setApplyStatus] = useState('')
  const [newJob, setNewJob] = useState({ title: '', company: '', location: '', description: '', salary: '', type: '' })
  const [posting, setPosting] = useState(false)

  const fetchJobs = async () => {
    setLoading(true)
    setError('')
    try {
      const res = await api.get('/jobs')
      setJobs(res.data)
    } catch (err) {
      setError('Unable to load jobs from the server. Showing sample listings.')
      setJobs(sampleJobs)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (!role) return navigate('/login')
    fetchJobs()
  }, [role, navigate])

  const candidateList = useMemo(() => jobs.slice(0, 6), [jobs])

  const apply = async (jobId) => {
    setApplyStatus('Applying...')
    try {
      await api.post(`/jobs/${jobId}/apply`, { coverLetter: 'I am excited to contribute to your team.' })
      setApplyStatus('Application submitted successfully.')
    } catch (err) {
      setApplyStatus(err?.response?.data?.message || 'Failed to apply. Please try again.')
    }
  }

  const submitJob = async (e) => {
    e.preventDefault()
    setPosting(true)
    setError('')
    try {
      await api.post('/jobs', newJob)
      setNewJob({ title: '', company: '', location: '', description: '', salary: '', type: '' })
      setApplyStatus('Job posted successfully.')
      fetchJobs()
    } catch (err) {
      setError(err?.response?.data?.message || 'Unable to post job, please try again.')
    } finally {
      setPosting(false)
    }
  }

  if (!role) return null

  return (
    <div className="container dashboard-page">
      <section className="dashboard-hero">
        <div>
          <span className="eyebrow">Dashboard</span>
          <h1>Welcome back, {name}</h1>
          <p>{role === 'recruiter' ? 'Post new roles and manage hiring in one polished workspace.' : 'Browse curated openings and send strong applications in seconds.'}</p>
        </div>
        <div className="dashboard-summary">
          <div>
            <strong>{jobs.length}</strong>
            <span>Active openings</span>
          </div>
          <div>
            <strong>{role === 'recruiter' ? 'Recruiter' : 'Candidate'}</strong>
            <span>Your role</span>
          </div>
          <div>
            <strong>{role === 'recruiter' ? 'Create a job' : 'Apply to roles'}</strong>
            <span>Next step</span>
          </div>
        </div>
      </section>

      {error && <div className="alert error">{error}</div>}
      {applyStatus && <div className="alert success">{applyStatus}</div>}

      {role === 'candidate' ? (
        <section className="section">
          <div className="section-head">
            <div>
              <span className="eyebrow">Candidate dashboard</span>
              <h2>Roles recommended for you</h2>
            </div>
          </div>
          {loading ? (
            <div className="loader">Loading opportunities...</div>
          ) : (
            <div className="jobs-grid">
              {candidateList.map(job => (
                <div key={job._id} className="candidate-card">
                  <JobCard job={job} />
                  <button className="button primary" onClick={() => apply(job._id)}>Apply now</button>
                </div>
              ))}
            </div>
          )}
        </section>
      ) : (
        <section className="section recruiter-grid">
          <div className="recruiter-panel">
            <span className="eyebrow">Recruiter dashboard</span>
            <h2>Post a new job</h2>
            <form onSubmit={submitJob} className="job-form">
              <input placeholder="Role title" value={newJob.title} onChange={e => setNewJob({ ...newJob, title: e.target.value })} />
              <input placeholder="Company" value={newJob.company} onChange={e => setNewJob({ ...newJob, company: e.target.value })} />
              <input placeholder="Location" value={newJob.location} onChange={e => setNewJob({ ...newJob, location: e.target.value })} />
              <input placeholder="Salary range" value={newJob.salary} onChange={e => setNewJob({ ...newJob, salary: e.target.value })} />
              <input placeholder="Type (Full-time, Remote, Internship)" value={newJob.type} onChange={e => setNewJob({ ...newJob, type: e.target.value })} />
              <textarea placeholder="Job description" value={newJob.description} onChange={e => setNewJob({ ...newJob, description: e.target.value })} />
              <button type="submit" className="button primary" disabled={posting}>{posting ? 'Posting...' : 'Post job'}</button>
            </form>
          </div>
          <div className="recruiter-panel recruiter-jobs">
            <div className="panel-header">
              <span className="eyebrow">Your listings</span>
              <p>Review current job postings and candidate interest.</p>
            </div>
            {loading ? (
              <div className="loader">Loading current listings...</div>
            ) : (
              <div className="jobs-grid">
                {jobs.slice(0, 6).map(job => <JobCard key={job._id} job={job} />)}
              </div>
            )}
          </div>
        </section>
      )}
    </div>
  )
}
