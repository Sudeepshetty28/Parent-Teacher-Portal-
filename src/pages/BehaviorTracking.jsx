import React, { useState } from 'react'
import { useData } from '../context/DataContext'
import { useAuth } from '../context/AuthContext'
import StatusBadge from '../components/StatusBadge'
import Modal from '../components/Modal'

export default function BehaviorTracking() {
  const { behavior, setBehavior, students } = useData()
  const { user, can } = useAuth()
  const [open, setOpen] = useState(false)
  const [form, setForm] = useState({ studentId: 'stu-1', category: 'Positive', note: '' })

  const add = (e) => {
    e.preventDefault()
    const stu = students.find(s => s.id === form.studentId)
    setBehavior(prev => [{ id: `bh-${Date.now()}`, ...form, studentName: stu?.name, teacherName: user.name, date: new Date().toISOString().slice(0, 10) }, ...prev])
    setOpen(false)
  }

  return (
    <div>
      <div className="flex-between" style={{ marginBottom: 18 }}>
        <h1>Behavior Tracking</h1>
        {can('manage_behavior') && <button className="btn btn-primary" onClick={() => setOpen(true)}>Add Record</button>}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {behavior.map(b => (
          <div key={b.id} className="card">
            <div className="flex-between"><strong>{b.studentName}</strong><StatusBadge status={b.category} /></div>
            <p style={{ marginTop: 6 }}>{b.note}</p>
            <div className="text-muted" style={{ fontSize: 12, marginTop: 6 }}>{b.teacherName} • {b.date}</div>
          </div>
        ))}
      </div>
      <Modal open={open} title="Add Behavior Record" onClose={() => setOpen(false)}>
        <form onSubmit={add} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <select className="select" value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}><option>Positive</option><option>Concern</option></select>
          <textarea className="textarea" rows={3} placeholder="Observation / feedback" value={form.note} onChange={e => setForm({ ...form, note: e.target.value })} required />
          <button className="btn btn-primary" type="submit">Save</button>
        </form>
      </Modal>
    </div>
  )
}
