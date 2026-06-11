import React from 'react'
import { Link } from 'react-router-dom'
import sampleJobs from '../data/sampleJobs'
import JobCard from '../components/JobCard'

export default function Landing() {
  return (
    <div>
      <section className="hero-section">
        <div className="hero-copy container">
          <span className="eyebrow">Hire smarter. Apply faster.</span>
          <h1>Professional roles for modern teams and ambitious candidates.</h1>
          <p>Discover curated opportunities, manage applications with a recruiter dashboard, and land your next internship or full-time role.</p>
          <div className="hero-actions">
            <Link to="/jobs" className="button primary">Explore Jobs</Link>
            <Link to="/register" className="button secondary">Join as Candidate</Link>
          </div>
        </div>
        <div className="hero-visual container">
          <div className="hero-stats-card">
            <div>
              <strong>10+</strong>
              <span>Sample opportunities</span>
            </div>
            <div>
              <strong>2 roles</strong>
              <span>Candidate & recruiter dashboards</span>
            </div>
            <div>
              <strong>5 min</strong>
              <span>To build a standout resume project</span>
            </div>
          </div>
          <div className="featured-jobs-grid">
            {sampleJobs.slice(0, 4).map(job => (
              <div className="featured-card" key={job._id}>
                <div className="job-type-pill">{job.type}</div>
                <h3>{job.title}</h3>
                <p>{job.company}</p>
                <div className="meta-row">{job.location} • {job.postedAt}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section container">
        <div className="section-head">
          <div>
            <span className="eyebrow">Platform benefits</span>
            <h2>Built to impress recruiters and internships reviewers.</h2>
          </div>
        </div>
        <div className="feature-grid">
          <div className="feature-card">
            <h3>Modern recruiter workflow</h3>
            <p>Post jobs, track applications, and manage listings from a dedicated dashboard.</p>
          </div>
          <div className="feature-card">
            <h3>Candidate experience</h3>
            <p>Apply with a cover letter, save favorites, and see well-organized job details.</p>
          </div>
          <div className="feature-card">
            <h3>Designed for portfolio impact</h3>
            <p>Clean styling, responsive layout, and polished sections that show product maturity.</p>
          </div>
        </div>
      </section>

      <section className="section container">
        <div className="section-head">
          <div>
            <span className="eyebrow">Featured roles</span>
            <h2>Current openings from top sample employers.</h2>
          </div>
          <Link to="/jobs" className="button tertiary">View all jobs</Link>
        </div>
        <div className="jobs-grid">
          {sampleJobs.slice(0, 6).map(job => <JobCard key={job._id} job={job} />)}
        </div>
      </section>
    </div>
  )
}
