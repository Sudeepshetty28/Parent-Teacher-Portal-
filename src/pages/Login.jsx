import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useData } from '../context/DataContext'
import { getDashboardPath } from '../utils/permissions'

export default function Login() {
  const { login, demoLogin } = useAuth()
  const { users } = useData()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    const res = login(email, password, users)
    if (!res.ok) return setError(res.message)
    navigate(getDashboardPath(res.user.role))
  }

  const quick = (role) => {
    const u = demoLogin(role, users)
    if (u) navigate(getDashboardPath(u.role))
  }

  return (
    <div className="container" style={{ maxWidth: 460, padding: '60px 20px' }}>
      <div className="card">
        <h2 style={{ marginBottom: 6 }}>ParentTeacher Connect</h2>
        <p className="text-muted" style={{ marginBottom: 18 }}>Sign in to your school portal (Simulated RBAC).</p>
        {error && <div className="badge badge-danger" style={{ marginBottom: 12, padding: 8, width: '100%' }}>{error}</div>}
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <input className="input" type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required />
          <input className="input" type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} required />
          <button className="btn btn-primary" type="submit">Login</button>
        </form>
        <div style={{ marginTop: 18, borderTop: '1px solid var(--border)', paddingTop: 14 }}>
          <div className="text-muted" style={{ fontSize: 12, marginBottom: 8 }}>One-click Demo Login:</div>
          <div className="flex" style={{ flexWrap: 'wrap' }}>
            <button className="btn btn-outline btn-sm" onClick={() => quick('parent')}>Parent</button>
            <button className="btn btn-outline btn-sm" onClick={() => quick('teacher')}>Teacher</button>
            <button className="btn btn-outline btn-sm" onClick={() => quick('admin')}>Admin</button>
          </div>
        </div>
        <div className="flex-between text-muted" style={{ marginTop: 16, fontSize: 13 }}>
          <Link to="/register" style={{ color: 'var(--primary)' }}>Register as Parent/Teacher</Link>
          <Link to="/parent-registration">Parent Form</Link>
        </div>
      </div>
    </div>
  )
}
