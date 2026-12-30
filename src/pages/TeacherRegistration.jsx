import React, { useState } from 'react'
import { useData } from '../context/DataContext'

export default function TeacherRegistration() {
  const { setUsers, notify } = useData()
  const init = { name: '', email: '', phone: '', password: '', employeeId: '', subject: '', assignedClasses: '8-A', experience: '', availability: '' }
  const [form, setForm] = useState(init)
  const [saved, setSaved] = useState(false)

  const submit = (e) => {
    e.preventDefault()
    setUsers(prev => [{ id: `u-${Date.now()}`, role: 'teacher', status: 'Active', ...form, assignedClasses: form.assignedClasses.split(',').map(s => s.trim()) }, ...prev])
    notify(`New teacher registered: ${form.name}`)
    setSaved(true)
    setForm(init)
  }

  return (
    <div className="container" style={{ maxWidth: 680, padding: '32px 20px' }}>
      <div className="card">
        <h2 style={{ marginBottom: 6 }}>Teacher Registration</h2>
        <p className="text-muted" style={{ marginBottom: 18 }}>Add a teacher profile and assign classes.</p>
        {saved && <div className="badge badge-success" style={{ marginBottom: 12, padding: 8 }}>Teacher saved to localStorage!</div>}
        <form onSubmit={submit} className="grid grid-2">
          <input className="input" placeholder="Teacher Full Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
          <input className="input" type="email" placeholder="Email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required />
          <input className="input" placeholder="Phone Number" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} required />
          <input className="input" type="password" placeholder="Password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} required />
          <input className="input" placeholder="Employee ID" value={form.employeeId} onChange={e => setForm({ ...form, employeeId: e.target.value })} required />
          <input className="input" placeholder="Subject" value={form.subject} onChange={e => setForm({ ...form, subject: e.target.value })} required />
          <input className="input" placeholder="Assigned Classes (e.g., 8-A, 8-B)" value={form.assignedClasses} onChange={e => setForm({ ...form, assignedClasses: e.target.value })} />
          <input className="input" placeholder="Experience" value={form.experience} onChange={e => setForm({ ...form, experience: e.target.value })} />
          <input className="input" placeholder="Availability" value={form.availability} onChange={e => setForm({ ...form, availability: e.target.value })} />
          <button className="btn btn-primary" type="submit">Add Teacher</button>
        </form>
      </div>
    </div>
  )
}
