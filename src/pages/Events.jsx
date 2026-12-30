import React, { useState } from 'react'
import { useData } from '../context/DataContext'
import { useAuth } from '../context/AuthContext'
import Modal from '../components/Modal'

export default function Events() {
  const { events, setEvents, notify } = useData()
  const { can } = useAuth()
  const [open, setOpen] = useState(false)
  const [form, setForm] = useState({ title: '', category: 'School Event', date: '2027-02-15', time: '10:00 AM', venue: 'Main Hall', organizer: 'School Office', description: '' })

  const add = (e) => {
    e.preventDefault()
    if (!can('manage_events') && !can('post_announcements')) return alert('Permission denied.')
    setEvents(prev => [{ id: `ev-${Date.now()}`, ...form }, ...prev])
    notify(`New Event: ${form.title}`)
    setOpen(false)
  }

  return (
    <div>
      <div className="flex-between" style={{ marginBottom: 18 }}>
        <h1>Events & Announcements</h1>
        {(can('manage_events') || can('post_announcements')) && <button className="btn btn-primary" onClick={() => setOpen(true)}>Add Event</button>}
      </div>
      <div className="grid grid-2">
        {events.map(e => (
          <div key={e.id} className="card">
            <span className="badge" style={{ marginBottom: 6 }}>{e.category}</span>
            <h3>{e.title}</h3>
            <div className="text-muted">{e.date} • {e.time} • {e.venue}</div>
            <p style={{ marginTop: 8 }}>{e.description}</p>
          </div>
        ))}
      </div>
      <Modal open={open} title="Create Event / Announcement" onClose={() => setOpen(false)}>
        <form onSubmit={add} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <input className="input" placeholder="Title" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} required />
          <input className="input" type="date" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} required />
          <input className="input" placeholder="Venue" value={form.venue} onChange={e => setForm({ ...form, venue: e.target.value })} required />
          <textarea className="textarea" rows={3} placeholder="Description" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} required />
          <button className="btn btn-primary" type="submit">Publish</button>
        </form>
      </Modal>
    </div>
  )
}
