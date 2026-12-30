import React from 'react'
import { Link } from 'react-router-dom'

export default function StudentCard({ student }) {
  return (
    <div className="card">
      <div className="flex" style={{ marginBottom: 10 }}>
        <img src={student.avatar} alt={student.name} style={{ width: 52, height: 52, borderRadius: '50%', objectFit: 'cover' }} />
        <div>
          <h4>{student.name}</h4>
          <div className="text-muted">Class {student.class}-{student.section} • Roll #{student.rollNumber}</div>
        </div>
      </div>
      <div className="flex-between" style={{ fontSize: 13, marginBottom: 12 }}>
        <span>Attendance: <strong>{student.attendancePct}%</strong></span>
        <span>Score: <strong>{student.overallPct}%</strong></span>
      </div>
      <Link to={`/students/${student.id}`} className="btn btn-outline btn-sm" style={{ width: '100%' }}>View Profile</Link>
    </div>
  )
}
