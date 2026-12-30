import React from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useData } from '../context/DataContext'
import StatCard from '../components/StatCard'
import StudentCard from '../components/StudentCard'

export default function TeacherDashboard() {
  const { user } = useAuth()
  const { students, homework, messages, meetings } = useData()
  const assigned = students.filter(s => s.teacherId === user.id)

  return (
    <div>
      <h1 style={{ marginBottom: 4 }}>Teacher Dashboard</h1>
      <p className="text-muted" style={{ marginBottom: 20 }}>Welcome back, {user.name}.</p>
      <div className="grid grid-4" style={{ marginBottom: 24 }}>
        <StatCard label="Assigned Students" value={assigned.length} />
        <StatCard label="Pending Homework" value={homework.filter(h => h.status === 'Pending').length} />
        <StatCard label="Messages" value={messages.length} />
        <StatCard label="Meetings" value={meetings.length} />
      </div>
      <h3 style={{ marginBottom: 12 }}>Assigned Students</h3>
      <div className="grid grid-2" style={{ marginBottom: 20 }}>
        {assigned.map(s => <StudentCard key={s.id} student={s} />)}
      </div>
      <div className="flex" style={{ flexWrap: 'wrap' }}>
        <Link to="/attendance" className="btn btn-primary btn-sm">Mark Attendance</Link>
        <Link to="/academics" className="btn btn-outline btn-sm">Add Grades</Link>
        <Link to="/homework" className="btn btn-outline btn-sm">Create Homework</Link>
      </div>
    </div>
  )
}
