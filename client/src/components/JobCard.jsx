import React from 'react'
import { Link } from 'react-router-dom'

export default function JobCard({ job }) {
  return (
    <article className="job-card">
      <div className="job-card-head">
        <div>
          <h3>{job.title}</h3>
          <p className="company-name">{job.company}</p>
        </div>
        {job.type && <span className="job-type-pill">{job.type}</span>}
      </div>
      <div className="job-meta">{job.location} • {job.salary || 'Competitive'}</div>
      <p>{job.description?.slice(0, 160)}{job.description?.length > 160 ? '...' : ''}</p>
      <div className="job-tags">
        {job.tags?.map(tag => <span key={tag}>{tag}</span>)}
      </div>
      <Link to={`/jobs/${job._id}`} className="button secondary small">View details</Link>
    </article>
  )
}
