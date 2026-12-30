import React, { useState } from 'react'
import { useData } from '../context/DataContext'
import { useAuth } from '../context/AuthContext'
import Modal from '../components/Modal'

export default function AcademicProgress() {
  const { grades, setGrades, students } = useData()
  const { can } = useAuth()
  const [open, setOpen] = useState(false)
  const [form, setForm] = useState({ studentId: 'stu-1', subject: '', exam: 'Final 2027', score: 85, maxScore: 100, grade: 'A', feedback: '' })

  const addGrade = (e) => {
    e.preventDefault()
    if (!can('edit_grades')) return alert('Permission denied.')
    const stu = students.find(s => s.id === form.studentId)
    setGrades(prev => [{ id: `g-${Date.now()}`, ...form, studentName: stu?.name || 'Student' }, ...prev])
    setOpen(false)
  }

  return (
    <div>
      <div className="flex-between" style={{ marginBottom: 18 }}>
        <h1>Academic Progress</h1>
        {can('edit_grades') && <button className="btn btn-primary" onClick={() => setOpen(true)}>Add Grade</button>}
      </div>
      <div className="table-wrap">
        <table>
          <thead><tr><th>Student</th><th>Subject</th><th>Exam</th><th>Score</th><th>Grade</th><th>Feedback</th></tr></thead>
          <tbody>
            {grades.map(g => (
              <tr key={g.id}><td>{g.studentName}</td><td>{g.subject}</td><td>{g.exam}</td><td>{g.score}/{g.maxScore}</td><td><span className="badge">{g.grade}</span></td><td>{g.feedback}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
      <Modal open={open} title="Add Grade" onClose={() => setOpen(false)}>
        <form onSubmit={addGrade} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <input className="input" placeholder="Subject" value={form.subject} onChange={e => setForm({ ...form, subject: e.target.value })} required />
          <input className="input" placeholder="Exam" value={form.exam} onChange={e => setForm({ ...form, exam: e.target.value })} required />
          <input className="input" type="number" placeholder="Score" value={form.score} onChange={e => setForm({ ...form, score: Number(e.target.value) })} required />
          <input className="input" placeholder="Grade (A+, A, B...)" value={form.grade} onChange={e => setForm({ ...form, grade: e.target.value })} required />
          <textarea className="textarea" rows={2} placeholder="Teacher feedback" value={form.feedback} onChange={e => setForm({ ...form, feedback: e.target.value })} />
          <button className="btn btn-primary" type="submit">Save Grade</button>
        </form>
      </Modal>
    </div>
  )
}
