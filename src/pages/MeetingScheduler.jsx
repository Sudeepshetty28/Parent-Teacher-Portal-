import React, { useState } from 'react'
import { useData } from '../context/DataContext'
import { useAuth } from '../context/AuthContext'
import MeetingCalendar from '../components/MeetingCalendar'
import Modal from '../components/Modal'

export default function MeetingScheduler() {
  const { meetings, setMeetings, notify } = useData()
  const { user, can } = useAuth()
  const [open, setOpen] = useState(false)
  const [form, setForm] = useState({ date: '2027-01-12', time: '03:00 PM', type: 'Online', purpose: '' })

  const schedule = (e) => {
    e.preventDefault()
    setMeetings(prev => [{
      id: `mt-${Date.now()}`, parentId: user.id, parentName: user.name,
      teacherId: 'u-teacher', teacherName: 'Mr. Rajesh Verma', studentName: 'Aarav Nair',
      ...form, status: 'Pending',
    }, ...prev])
    notify(`Meeting requested by ${user.name} for ${form.date}`, 'u-teacher')
    setOpen(false)
  }

  const updateStatus = (id, status) => {
    if (!can('manage_meetings')) return alert('Permission denied.')
    setMeetings(prev => prev.map(m => m.id === id ? { ...m, status } : m))
    notify(`Meeting marked as ${status}.`)
  }

  return (
    <div>
      <div className="flex-between" style={{ marginBottom: 18 }}>
        <h1>Meeting Scheduler</h1>
        <button className="btn btn-primary" onClick={() => setOpen(true)}>Schedule Meeting</button>
      </div>
      <MeetingCalendar meetings={meetings} onStatus={can('manage_meetings') ? updateStatus : undefined} />
      <Modal open={open} title="Schedule Parent-Teacher Meeting" onClose={() => setOpen(false)}>
        <form onSubmit={schedule} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <input className="input" type="date" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} required />
          <input className="input" placeholder="Time (e.g., 03:00 PM)" value={form.time} onChange={e => setForm({ ...form, time: e.target.value })} required />
          <select className="select" value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}><option>Online</option><option>In-person</option></select>
          <textarea className="textarea" rows={3} placeholder="Meeting purpose..." value={form.purpose} onChange={e => setForm({ ...form, purpose: e.target.value })} required />
          <button className="btn btn-primary" type="submit">Request Meeting</button>
        </form>
      </Modal>
    </div>
  )
}
