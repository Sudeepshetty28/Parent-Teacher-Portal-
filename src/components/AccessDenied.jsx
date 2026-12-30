import React from 'react'
import { Link } from 'react-router-dom'
import { ShieldAlert } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { getDashboardPath } from '../utils/permissions'

export default function AccessDenied() {
  const { user } = useAuth()
  return (
    <div className="container" style={{ padding: '80px 20px', textAlign: 'center' }}>
      <ShieldAlert size={52} color="var(--danger)" style={{ marginBottom: 14 }} />
      <h1>Access Denied</h1>
      <p className="text-muted" style={{ margin: '10px 0 22px' }}>
        Your role (<strong>{user?.role || 'guest'}</strong>) does not have permission to view this page.
      </p>
      <Link to={user ? getDashboardPath(user.role) : '/login'} className="btn btn-primary">Go to My Dashboard</Link>
    </div>
  )
}
