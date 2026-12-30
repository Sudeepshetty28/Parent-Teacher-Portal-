import React from 'react'

export default function Footer() {
  return (
    <footer style={{ marginTop: 48, borderTop: '1px solid var(--border)', background: 'var(--surface)', padding: '22px 0', textAlign: 'center' }}>
      <div className="container text-muted" style={{ fontSize: 13 }}>
        ParentTeacher Connect • React + Vite Frontend Demo (Simulated RBAC & localStorage Persistence)
      </div>
    </footer>
  )
}
