import React from 'react'
import { Link } from 'react-router-dom'
import { Users, MessageSquare, Calendar, CreditCard } from 'lucide-react'
import { useData } from '../context/DataContext'
import StatCard from '../components/StatCard'

export default function Dashboard() {
  const { students, users, messages, meetings, fees, events } = useData()
  const pendingFees = fees.reduce((s, f) => s + f.pending, 0)

  return (
    <div className="container" style={{ padding: '40px 20px' }}>
      <div className="card" style={{ background: 'linear-gradient(135deg, #EC4899 0%, #1E293B 100%)', color: '#fff', padding: 40, marginBottom: 28, textAlign: 'center' }}>
        <h1 style={{ fontSize: 36, fontWeight: 800, marginBottom: 10 }}>ParentTeacher Connect</h1>
        <p style={{ fontSize: 16, opacity: 0.92, marginBottom: 22 }}>
          Warm, modern communication and collaboration portal for schools, parents, and teachers.
        </p>
        <div className="flex" style={{ justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/login" className="btn" style={{ background: '#fff', color: '#1E293B' }}>Login to Portal</Link>
          <Link to="/register" className="btn btn-outline" style={{ borderColor: '#fff', color: '#fff' }}>Register</Link>
        </div>
      </div>

      <div className="grid grid-4" style={{ marginBottom: 28 }}>
        <StatCard label="Total Students" value={students.length} icon={<Users size={20} />} />
        <StatCard label="Total Parents" value={users.filter(u => u.role === 'parent').length} icon={<Users size={20} />} />
        <StatCard label="Unread Messages" value={messages.filter(m => !m.read).length} icon={<MessageSquare size={20} />} />
        <StatCard label="Pending Fees" value={`₹${pendingFees.toLocaleString()}`} icon={<CreditCard size={20} />} />
      </div>

      <div className="grid grid-2">
        <div className="card">
          <h3 style={{ marginBottom: 10 }}>Upcoming Meetings ({meetings.length})</h3>
          {meetings.map(m => <div key={m.id} className="text-muted" style={{ padding: '6px 0' }}>{m.studentName} • {m.date} {m.time} ({m.status})</div>)}
        </div>
        <div className="card">
          <h3 style={{ marginBottom: 10 }}>Upcoming Events ({events.length})</h3>
          {events.map(e => <div key={e.id} className="text-muted" style={{ padding: '6px 0' }}>{e.title} • {e.date}</div>)}
        </div>
      </div>
    </div>
  )
}
