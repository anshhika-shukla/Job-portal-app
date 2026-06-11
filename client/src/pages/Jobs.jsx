import React, { useEffect, useState } from 'react'
import api from '../services/api'
import JobCard from '../components/JobCard'
import sampleJobs from '../data/sampleJobs'

export default function Jobs() {
  const [jobs, setJobs] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')

  useEffect(() => {
    const fetchJobs = async () => {
      setLoading(true)
      setError('')
      try {
        const res = await api.get('/jobs')
        setJobs(res.data)
      } catch (err) {
        setError('Unable to reach the server. Showing sample jobs instead.')
        setJobs(sampleJobs)
      } finally {
        setLoading(false)
      }
    }
    fetchJobs()
  }, [])

  const filteredJobs = jobs.filter(job =>
    job.title.toLowerCase().includes(search.toLowerCase()) ||
    job.company.toLowerCase().includes(search.toLowerCase()) ||
    job.location.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="container section">
      <div className="section-head">
        <div>
          <span className="eyebrow">Job listings</span>
          <h2>Explore all available opportunities</h2>
        </div>
        <input
          className="search-input"
          placeholder="Search jobs, locations, or companies"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      {error && <div className="alert error">{error}</div>}
      {loading ? (
        <div className="loader">Loading job list...</div>
      ) : (
        <div className="jobs-grid">
          {filteredJobs.length ? filteredJobs.map(job => <JobCard key={job._id} job={job} />) : <div className="empty-state">No jobs matched your search.</div>}
        </div>
      )}
    </div>
  )
}
