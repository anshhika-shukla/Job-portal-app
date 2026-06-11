import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../services/api'

export default function Login(){
  const [email,setEmail]=useState('')
  const [password,setPassword]=useState('')
  const [loading,setLoading]=useState(false)
  const [error,setError]=useState('')
  const navigate = useNavigate()

  const submit = async (e)=>{
    e.preventDefault()
    setLoading(true)
    setError('')
    try{
      const res = await api.post('/auth/login',{email,password})
      localStorage.setItem('token', res.data.token)
      const me = await api.get('/auth/me')
      localStorage.setItem('role', me.data.role)
      localStorage.setItem('name', me.data.name)
      navigate('/dashboard')
    }catch(err){
      setError(err?.response?.data?.message || 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container section center-page">
      <div className="auth-panel">
        <span className="eyebrow">Login</span>
        <h2>Welcome back</h2>
        {error && <div className="alert error">{error}</div>}
        <form onSubmit={submit} className="auth-form">
          <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
          <input placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
          <button type="submit" className="button primary" disabled={loading}>{loading ? 'Signing in...' : 'Login'}</button>
        </form>
      </div>
    </div>
  )
}
