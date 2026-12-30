import React from 'react'
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts'
import { useData } from '../context/DataContext'
import StatCard from '../components/StatCard'

export default function AdminDashboard() {
  const { users, students, fees, messages, meetings, events, setUsers } = useData()
  const totalCollected = fees.reduce((s, f) => s + f.paid, 0)
  const chartData = [
    { name: 'Students', count: students.length },
    { name: 'Users', count: users.length },
    { name: 'Messages', count: messages.length },
    { name: 'Meetings', count: meetings.length },
    { name: 'Events', count: events.length },
  ]

  return (
    <div>
      <h1 style={{ marginBottom: 4 }}>Admin Dashboard</h1>
      <p className="text-muted" style={{ marginBottom: 20 }}>Complete school oversight and user role management.</p>
      <div className="grid grid-4" style={{ marginBottom: 24 }}>
        <StatCard label="Total Students" value={students.length} />
        <StatCard label="Total Users" value={users.length} />
        <StatCard label="Fees Collected" value={`₹${totalCollected.toLocaleString()}`} />
        <StatCard label="Events" value={events.length} />
      </div>

      <div className="card" style={{ marginBottom: 24 }}>
        <h3 style={{ marginBottom: 12 }}>System Activity Overview</h3>
        <div style={{ width: '100%', height: 220 }}>
          <ResponsiveContainer>
            <BarChart data={chartData}>
              <XAxis dataKey="name" /><YAxis /><Tooltip />
              <Bar dataKey="count" fill="#EC4899" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="card">
        <h3 style={{ marginBottom: 12 }}>Manage Users</h3>
        <div className="table-wrap">
          <table>
            <thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Status</th><th>Action</th></tr></thead>
            <tbody>
              {users.map(u => (
                <tr key={u.id}>
                  <td>{u.name}</td><td>{u.email}</td>
                  <td>
                    <select className="select" style={{ width: 120, padding: '4px 8px' }} value={u.role} onChange={e => setUsers(prev => prev.map(x => x.id === u.id ? { ...x, role: e.target.value } : x))}>
                      <option value="parent">parent</option><option value="teacher">teacher</option><option value="admin">admin</option>
                    </select>
                  </td>
                  <td>{u.status}</td>
                  <td><button className="btn btn-danger btn-sm" onClick={() => setUsers(prev => prev.filter(x => x.id !== u.id))}>Delete</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
