import React, { useState } from 'react'
import api from '../services/api'
import { useNavigate } from 'react-router-dom'

export default function CreateJob() {
  const [title, setTitle] = useState('')
  const [company, setCompany] = useState('')
  const [location, setLocation] = useState('')
  const [description, setDescription] = useState('')
  const [salary, setSalary] = useState('')
  const [type, setType] = useState('Full-time')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const submit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setMessage('')
    try {
      await api.post('/jobs', { title, company, location, description, salary, type })
      setMessage('Job created successfully.')
      setTitle('')
      setCompany('')
      setLocation('')
      setDescription('')
      setSalary('')
      setType('Full-time')
      setTimeout(() => navigate('/dashboard'), 1000)
    } catch (err) {
      setError(err?.response?.data?.message || 'Create failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container section">
      <div className="form-panel">
        <span className="eyebrow">Recruiter tool</span>
        <h2>Post a high-impact job</h2>
        {error && <div className="alert error">{error}</div>}
        {message && <div className="alert success">{message}</div>}
        <form onSubmit={submit} className="job-form">
          <input placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} />
          <input placeholder="Company" value={company} onChange={e => setCompany(e.target.value)} />
          <input placeholder="Location" value={location} onChange={e => setLocation(e.target.value)} />
          <input placeholder="Salary range" value={salary} onChange={e => setSalary(e.target.value)} />
          <input placeholder="Type (e.g. Full-time, Remote)" value={type} onChange={e => setType(e.target.value)} />
          <textarea placeholder="Description" value={description} onChange={e => setDescription(e.target.value)} />
          <button type="submit" className="button primary" disabled={loading}>{loading ? 'Posting...' : 'Publish job'}</button>
        </form>
      </div>
    </div>
  )
}
