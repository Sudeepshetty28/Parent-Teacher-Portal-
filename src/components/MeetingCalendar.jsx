import React from 'react'
import StatusBadge from './StatusBadge'

export default function MeetingCalendar({ meetings, onStatus }) {
  return (
    <div className="table-wrap">
      <table>
        <thead><tr><th>Student</th><th>Parent</th><th>Teacher</th><th>Date & Time</th><th>Type</th><th>Status</th><th>Action</th></tr></thead>
        <tbody>
          {meetings.map(m => (
            <tr key={m.id}>
              <td>{m.studentName}</td>
              <td>{m.parentName}</td>
              <td>{m.teacherName}</td>
              <td>{m.date} • {m.time}</td>
              <td>{m.type}</td>
              <td><StatusBadge status={m.status} /></td>
              <td>
                {onStatus && m.status === 'Pending' && (
                  <div className="flex">
                    <button className="btn btn-primary btn-sm" onClick={() => onStatus(m.id, 'Confirmed')}>Confirm</button>
                    <button className="btn btn-danger btn-sm" onClick={() => onStatus(m.id, 'Rejected')}>Reject</button>
                  </div>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
