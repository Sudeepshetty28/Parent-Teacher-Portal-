import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useData } from '../context/DataContext'
import { useAuth } from '../context/AuthContext'
import { getDashboardPath } from '../utils/permissions'

export default function Register() {
  const { setUsers } = useData()
  const { setUser } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '', role: 'parent' })
  const [error, setError] = useState('')

  const submit = (e) => {
    e.preventDefault()
    if (form.password !== form.confirm) return setError('Passwords do not match.')
    const newUser = { id: `u-${Date.now()}`, name: form.name, email: form.email, password: form.password, role: form.role, status: 'Active' }
    setUsers(prev => [newUser, ...prev])
    setUser(newUser)
    navigate(getDashboardPath(newUser.role))
  }

  return (
    <div className="container" style={{ maxWidth: 480, padding: '50px 20px' }}>
      <div className="card">
        <h2 style={{ marginBottom: 6 }}>Create Account</h2>
        <p className="text-muted" style={{ marginBottom: 16 }}>Register as a Parent or Teacher.</p>
        {error && <div className="badge badge-danger" style={{ marginBottom: 12, padding: 8, width: '100%' }}>{error}</div>}
        <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <input className="input" placeholder="Full Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
          <input className="input" type="email" placeholder="Email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required />
          <input className="input" type="password" placeholder="Password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} required />
          <input className="input" type="password" placeholder="Confirm Password" value={form.confirm} onChange={e => setForm({ ...form, confirm: e.target.value })} required />
          <select className="select" value={form.role} onChange={e => setForm({ ...form, role: e.target.value })}>
            <option value="parent">Parent</option>
            <option value="teacher">Teacher</option>
          </select>
          <button className="btn btn-primary" type="submit">Register</button>
        </form>
        <p className="text-muted" style={{ marginTop: 14, fontSize: 13 }}>
          Already registered? <Link to="/login" style={{ color: 'var(--primary)' }}>Login</Link>
        </p>
      </div>
    </div>
  )
}
