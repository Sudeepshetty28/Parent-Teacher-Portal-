import React from 'react'
import { NavLink } from 'react-router-dom'
import { LayoutDashboard, MessageSquare, BookOpen, CalendarCheck, CreditCard, Calendar, FileText, ClipboardList, Smile, Image, FileBarChart, User } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { getDashboardPath } from '../utils/permissions'

export default function Sidebar() {
  const { user } = useAuth()
  return (
    <aside className="sidebar">
      <div style={{ marginBottom: 12, padding: '0 8px' }}>
        <div style={{ fontWeight: 700 }}>{user?.name}</div>
        <span className="badge" style={{ marginTop: 4 }}>{user?.role?.toUpperCase()}</span>
      </div>
      <NavLink to={getDashboardPath(user?.role)}><LayoutDashboard size={16} /> Dashboard</NavLink>
      <NavLink to="/students/stu-1"><User size={16} /> Student Profile</NavLink>
      <NavLink to="/messaging"><MessageSquare size={16} /> Messaging</NavLink>
      <NavLink to="/academics"><BookOpen size={16} /> Academic Progress</NavLink>
      <NavLink to="/attendance"><CalendarCheck size={16} /> Attendance</NavLink>
      <NavLink to="/fees"><CreditCard size={16} /> Fee Management</NavLink>
      <NavLink to="/homework"><ClipboardList size={16} /> Homework</NavLink>
      <NavLink to="/behavior"><Smile size={16} /> Behavior</NavLink>
      <NavLink to="/meetings"><Calendar size={16} /> Meetings</NavLink>
      <NavLink to="/events"><FileText size={16} /> Events</NavLink>
      <NavLink to="/gallery"><Image size={16} /> Photo Gallery</NavLink>
      <NavLink to="/reports"><FileBarChart size={16} /> Reports</NavLink>
    </aside>
  )
}
