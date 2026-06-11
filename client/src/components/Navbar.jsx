import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

export default function Navbar(){
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const role = localStorage.getItem('role');
  const logout = () => { localStorage.clear(); navigate('/login') }

  return (
    <header className="navbar">
      <div className="container nav-inner">
        <Link to="/" className="brand">Job Portal</Link>
        <nav className="nav-links">
          <Link to="/jobs">Jobs</Link>
          {token && <Link to="/dashboard">Dashboard</Link>}
          {!token && <Link to="/register">Register</Link>}
          {!token && <Link to="/login">Login</Link>}
          {token && role === 'recruiter' && <Link to="/create">Post Job</Link>}
          {token && <button className="ghost-button" onClick={logout}>Logout</button>}
        </nav>
      </div>
    </header>
  )
}
