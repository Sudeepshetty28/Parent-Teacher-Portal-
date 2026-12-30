import React, { useState } from 'react'
import { useData } from '../context/DataContext'
import { useAuth } from '../context/AuthContext'
import StatusBadge from '../components/StatusBadge'
import Modal from '../components/Modal'

export default function Homework() {
  const { homework, setHomework } = useData()
  const { can } = useAuth()
  const [open, setOpen] = useState(false)
  const [form, setForm] = useState({ title: '', subject: '', class: '8-A', dueDate: '2027-01-10', description: '' })

  const add = (e) => {
    e.preventDefault()
    setHomework(prev => [{ id: `hw-${Date.now()}`, ...form, status: 'Pending' }, ...prev])
    setOpen(false)
  }

  return (
    <div>
      <div className="flex-between" style={{ marginBottom: 18 }}>
        <h1>Homework & Assignments</h1>
        {can('manage_homework') && <button className="btn btn-primary" onClick={() => setOpen(true)}>Create Assignment</button>}
      </div>
      <div className="grid grid-2">
        {homework.map(h => (
          <div key={h.id} className="card">
            <div className="flex-between" style={{ marginBottom: 6 }}>
              <strong>{h.title}</strong><StatusBadge status={h.status} />
            </div>
            <div className="text-muted">{h.subject} • Class {h.class} • Due {h.dueDate}</div>
            <p style={{ marginTop: 8 }}>{h.description}</p>
          </div>
        ))}
      </div>
      <Modal open={open} title="Create Homework Assignment" onClose={() => setOpen(false)}>
        <form onSubmit={add} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <input className="input" placeholder="Title" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} required />
          <input className="input" placeholder="Subject" value={form.subject} onChange={e => setForm({ ...form, subject: e.target.value })} required />
          <input className="input" type="date" value={form.dueDate} onChange={e => setForm({ ...form, dueDate: e.target.value })} required />
          <textarea className="textarea" rows={3} placeholder="Description" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} required />
          <button className="btn btn-primary" type="submit">Assign</button>
        </form>
      </Modal>
    </div>
  )
}
