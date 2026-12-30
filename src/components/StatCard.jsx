import React from 'react'

export default function StatCard({ label, value, icon }) {
  return (
    <div className="card flex-between">
      <div>
        <div className="text-muted" style={{ fontSize: 13 }}>{label}</div>
        <div style={{ fontSize: 26, fontWeight: 800, marginTop: 4 }}>{value}</div>
      </div>
      {icon && <div style={{ padding: 10, borderRadius: 12, background: 'var(--primary-light)', color: 'var(--primary)' }}>{icon}</div>}
    </div>
  )
}
