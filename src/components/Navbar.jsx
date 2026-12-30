import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { HeartHandshake, Sun, Moon, LogOut, Menu, X, LayoutDashboard } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useTheme } from '../context/ThemeContext'
import { getDashboardPath } from '../utils/permissions'
import NotificationBell from './NotificationBell'

export default function Navbar() {
  const { user, logout } = useAuth()
  const { dark, toggleTheme } = useTheme()
  const navigate = useNavigate()
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="navbar">
      <div className="container flex-between" style={{ width: '100%' }}>
        <Link to="/" className="flex" style={{ fontWeight: 800, fontSize: 18, color: 'var(--primary)' }}>
          <HeartHandshake size={24} />
          <span>ParentTeacher <span style={{ color: 'var(--text)' }}>Connect</span></span>
        </Link>

        <nav className="nav-links">
          {user && (
            <>
              <Link to={getDashboardPath(user.role)}>Dashboard</Link>
              <Link to="/messaging">Messages</Link>
              <Link to="/academics">Academics</Link>
              <Link to="/attendance">Attendance</Link>
              <Link to="/fees">Fees</Link>
              <Link to="/meetings">Meetings</Link>
              <Link to="/events">Events</Link>
            </>
          )}
        </nav>

        <div className="flex">
          <button className="btn btn-outline btn-sm" onClick={toggleTheme}>
            {dark ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          {user && <NotificationBell />}
          {user ? (
            <>
              <Link to={getDashboardPath(user.role)} className="btn btn-outline btn-sm">
                <LayoutDashboard size={15} /> {user.role.toUpperCase()}
              </Link>
              <button className="btn btn-danger btn-sm" onClick={() => { logout(); navigate('/login') }}>
                <LogOut size={15} />
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-outline btn-sm">Login</Link>
              <Link to="/register" className="btn btn-primary btn-sm">Register</Link>
            </>
          )}
          <button className="btn btn-outline btn-sm mobile-toggle" onClick={() => setMobileOpen(o => !o)}>
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="card" style={{ position: 'absolute', top: 66, left: 0, right: 0, borderRadius: 0, zIndex: 90 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <Link to="/" onClick={() => setMobileOpen(false)}>Home</Link>
            <Link to="/messaging" onClick={() => setMobileOpen(false)}>Messages</Link>
            <Link to="/academics" onClick={() => setMobileOpen(false)}>Academics</Link>
            <Link to="/attendance" onClick={() => setMobileOpen(false)}>Attendance</Link>
            <Link to="/fees" onClick={() => setMobileOpen(false)}>Fees</Link>
            <Link to="/homework" onClick={() => setMobileOpen(false)}>Homework</Link>
            <Link to="/behavior" onClick={() => setMobileOpen(false)}>Behavior</Link>
            <Link to="/meetings" onClick={() => setMobileOpen(false)}>Meetings</Link>
            <Link to="/events" onClick={() => setMobileOpen(false)}>Events</Link>
            <Link to="/gallery" onClick={() => setMobileOpen(false)}>Gallery</Link>
            <Link to="/reports" onClick={() => setMobileOpen(false)}>Reports</Link>
          </div>
        </div>
      )}
    </header>
  )
}
