import React from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useData } from '../context/DataContext'
import StatCard from '../components/StatCard'

export default function ParentDashboard() {
  const { user } = useAuth()
  const { students, fees, messages, meetings, homework } = useData()
  const child = students.find(s => s.parentId === user.id) || students[0]
  const childFee = fees.find(f => f.studentId === child?.id)
  const unread = messages.filter(m => m.receiverId === user.id && !m.read).length

  return (
    <div>
      <h1 style={{ marginBottom: 4 }}>Parent Dashboard</h1>
      <p className="text-muted" style={{ marginBottom: 20 }}>Overview for <strong>{child?.name}</strong> (Class {child?.class}-{child?.section}).</p>
      <div className="grid grid-4" style={{ marginBottom: 24 }}>
        <StatCard label="Overall Score" value={`${child?.overallPct ?? 0}%`} />
        <StatCard label="Attendance" value={`${child?.attendancePct ?? 0}%`} />
        <StatCard label="Pending Fee" value={`₹${(childFee?.pending ?? 0).toLocaleString()}`} />
        <StatCard label="Unread Messages" value={unread} />
      </div>
      <div className="card">
        <h3 style={{ marginBottom: 12 }}>Quick Actions</h3>
        <div className="flex" style={{ flexWrap: 'wrap' }}>
          <Link to={`/students/${child?.id}`} className="btn btn-primary btn-sm">View Child Profile</Link>
          <Link to="/messaging" className="btn btn-outline btn-sm">Message Teacher</Link>
          <Link to="/fees" className="btn btn-outline btn-sm">Pay Fees</Link>
          <Link to="/meetings" className="btn btn-outline btn-sm">Schedule Meeting</Link>
        </div>
      </div>
    </div>
  )
}
