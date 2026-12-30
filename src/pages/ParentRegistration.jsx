import React, { useState } from 'react'
import { useData } from '../context/DataContext'

export default function ParentRegistration() {
  const { setUsers, notify } = useData()
  const init = { name: '', email: '', phone: '', password: '', address: '', childName: '', studentId: '', className: '8', section: 'A', relationship: 'Mother' }
  const [form, setForm] = useState(init)
  const [saved, setSaved] = useState(false)

  const submit = (e) => {
    e.preventDefault()
    setUsers(prev => [{ id: `u-${Date.now()}`, role: 'parent', status: 'Active', ...form }, ...prev])
    notify(`New parent registered: ${form.name}`)
    setSaved(true)
    setForm(init)
  }

  return (
    <div className="container" style={{ maxWidth: 680, padding: '32px 20px' }}>
      <div className="card">
        <h2 style={{ marginBottom: 6 }}>Parent Registration</h2>
        <p className="text-muted" style={{ marginBottom: 18 }}>Link your parent account to your child's student record.</p>
        {saved && <div className="badge badge-success" style={{ marginBottom: 12, padding: 8 }}>Registration saved to localStorage!</div>}
        <form onSubmit={submit} className="grid grid-2">
          <input className="input" placeholder="Parent Full Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
          <input className="input" type="email" placeholder="Email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required />
          <input className="input" placeholder="Phone Number" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} required />
          <input className="input" type="password" placeholder="Password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} required />
          <input className="input" placeholder="Address" value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} required />
          <input className="input" placeholder="Child Name" value={form.childName} onChange={e => setForm({ ...form, childName: e.target.value })} required />
          <input className="input" placeholder="Student ID" value={form.studentId} onChange={e => setForm({ ...form, studentId: e.target.value })} required />
          <input className="input" placeholder="Class / Section" value={form.className} onChange={e => setForm({ ...form, className: e.target.value })} required />
          <select className="select" value={form.relationship} onChange={e => setForm({ ...form, relationship: e.target.value })}><option>Mother</option><option>Father</option><option>Guardian</option></select>
          <div className="flex">
            <button className="btn btn-primary" type="submit">Save Parent</button>
            <button className="btn btn-outline" type="button" onClick={() => setForm(init)}>Reset</button>
          </div>
        </form>
      </div>
    </div>
  )
}
