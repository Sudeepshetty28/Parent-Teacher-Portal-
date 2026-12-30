import React, { useState } from 'react'
import { useData } from '../context/DataContext'
import { useAuth } from '../context/AuthContext'
import StatusBadge from '../components/StatusBadge'

export default function Attendance() {
  const { attendance, setAttendance, students, notify } = useData()
  const { can } = useAuth()
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10))
  const [status, setStatus] = useState('Present')

  const mark = (stu) => {
    if (!can('mark_attendance')) return alert('Permission denied.')
    setAttendance(prev => [{ id: `att-${Date.now()}`, studentId: stu.id, studentName: stu.name, class: `${stu.class}-${stu.section}`, date, status }, ...prev])
    if (status === 'Absent') notify(`Attendance Alert: ${stu.name} marked Absent on ${date}`, stu.parentId)
  }

  return (
    <div>
      <h1 style={{ marginBottom: 16 }}>Attendance Tracking</h1>
      {can('mark_attendance') && (
        <div className="card flex" style={{ marginBottom: 20, flexWrap: 'wrap' }}>
          <input className="input" style={{ width: 170 }} type="date" value={date} onChange={e => setDate(e.target.value)} />
          <select className="select" style={{ width: 150 }} value={status} onChange={e => setStatus(e.target.value)}>
            <option>Present</option><option>Absent</option><option>Late</option><option>Excused</option>
          </select>
          {students.map(s => <button key={s.id} className="btn btn-primary btn-sm" onClick={() => mark(s)}>Mark {s.name}</button>)}
        </div>
      )}
      <div className="table-wrap">
        <table>
          <thead><tr><th>Student</th><th>Class</th><th>Date</th><th>Status</th></tr></thead>
          <tbody>
            {attendance.map(a => (
              <tr key={a.id}><td>{a.studentName}</td><td>{a.class}</td><td>{a.date}</td><td><StatusBadge status={a.status} /></td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
