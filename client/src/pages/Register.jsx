import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../services/api'

export default function Register(){
  const [name,setName]=useState('')
  const [email,setEmail]=useState('')
  const [password,setPassword]=useState('')
  const [role,setRole]=useState('candidate')
  const [loading,setLoading]=useState(false)
  const [error,setError]=useState('')
  const navigate = useNavigate()

  const submit = async (e)=>{
    e.preventDefault()
    setLoading(true)
    setError('')
    try{
      const res = await api.post('/auth/register',{name,email,password,role})
      localStorage.setItem('token', res.data.token)
      const me = await api.get('/auth/me')
      localStorage.setItem('role', me.data.role)
      localStorage.setItem('name', me.data.name)
      navigate('/dashboard')
    }catch(err){
      setError(err?.response?.data?.message || 'Register failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container section center-page">
      <div className="auth-panel">
        <span className="eyebrow">Create account</span>
        <h2>Start your hiring journey</h2>
        {error && <div className="alert error">{error}</div>}
        <form onSubmit={submit} className="auth-form">
          <input placeholder="Full name" value={name} onChange={e=>setName(e.target.value)} />
          <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
          <input placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
          <div className="radio-row">
            <label>
              <input type="radio" checked={role==='candidate'} onChange={()=>setRole('candidate')} /> Candidate
            </label>
            <label>
              <input type="radio" checked={role==='recruiter'} onChange={()=>setRole('recruiter')} /> Recruiter
            </label>
          </div>
          <button type="submit" className="button primary" disabled={loading}>{loading ? 'Joining...' : 'Register'}</button>
        </form>
      </div>
    </div>
  )
}
