import React from 'react'
import { Download, Printer } from 'lucide-react'
import { useData } from '../context/DataContext'
import { exportToCSV } from '../utils/storage'

export default function Reports() {
  const { grades, attendance, fees, messages, meetings } = useData()
  const list = [
    { name: 'Academic Progress Report', file: 'academics.csv', rows: grades },
    { name: 'Attendance Report', file: 'attendance.csv', rows: attendance },
    { name: 'Fee Collection Report', file: 'fees.csv', rows: fees },
    { name: 'Communication Report', file: 'messages.csv', rows: messages },
    { name: 'Meeting Report', file: 'meetings.csv', rows: meetings },
  ]
  return (
    <div>
      <div className="flex-between" style={{ marginBottom: 18 }}>
        <h1>Reports & Exports</h1>
        <button className="btn btn-outline" onClick={() => window.print()}><Printer size={16} /> Print / PDF</button>
      </div>
      <div className="grid grid-2">
        {list.map(r => (
          <div key={r.name} className="card flex-between">
            <div><h3>{r.name}</h3><div className="text-muted">{r.rows.length} records</div></div>
            <button className="btn btn-primary btn-sm" onClick={() => exportToCSV(r.file, r.rows)}><Download size={14} /> CSV</button>
          </div>
        ))}
      </div>
    </div>
  )
}
