import React from 'react'
import { useParams } from 'react-router-dom'
import { useData } from '../context/DataContext'
import StatusBadge from '../components/StatusBadge'

export default function StudentProfile() {
  const { id } = useParams()
  const { students, grades, fees, behavior } = useData()
  const stu = students.find(s => s.id === id) || students[0]
  if (!stu) return <div className="card">Student not found.</div>

  const stuGrades = grades.filter(g => g.studentId === stu.id)
  const stuFee = fees.find(f => f.studentId === stu.id)
  const stuBehavior = behavior.filter(b => b.studentId === stu.id)

  return (
    <div>
      <div className="card flex" style={{ marginBottom: 20, flexWrap: 'wrap' }}>
        <img src={stu.avatar} alt={stu.name} style={{ width: 84, height: 84, borderRadius: '50%', objectFit: 'cover' }} />
        <div>
          <h1>{stu.name}</h1>
          <div className="text-muted">ID: {stu.id} • Class {stu.class}-{stu.section} • Roll #{stu.rollNumber}</div>
          <div className="text-muted">Parent: {stu.parentName} • Class Teacher: {stu.teacherName}</div>
        </div>
      </div>
      <div className="grid grid-3" style={{ marginBottom: 20 }}>
        <div className="card"><div className="text-muted">Attendance</div><h2>{stu.attendancePct}%</h2></div>
        <div className="card"><div className="text-muted">Overall Score</div><h2>{stu.overallPct}%</h2></div>
        <div className="card"><div className="text-muted">Pending Fee</div><h2>₹{(stuFee?.pending ?? 0).toLocaleString()}</h2></div>
      </div>
      <div className="card" style={{ marginBottom: 20 }}>
        <h3 style={{ marginBottom: 10 }}>Grades</h3>
        {stuGrades.map(g => <div key={g.id} className="flex-between" style={{ padding: '6px 0', borderBottom: '1px solid var(--border)' }}><span>{g.subject} ({g.exam})</span><strong>{g.score}/{g.maxScore} ({g.grade})</strong></div>)}
      </div>
      <div className="card">
        <h3 style={{ marginBottom: 10 }}>Behavior Notes</h3>
        {stuBehavior.map(b => <div key={b.id} className="flex-between" style={{ padding: '6px 0' }}><span>{b.note}</span><StatusBadge status={b.category} /></div>)}
      </div>
    </div>
  )
}
