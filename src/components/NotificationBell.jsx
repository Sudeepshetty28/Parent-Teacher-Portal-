import React, { useState } from 'react'
import { Bell, Check, Trash2 } from 'lucide-react'
import { useData } from '../context/DataContext'
import { useAuth } from '../context/AuthContext'

export default function NotificationBell() {
  const { notifications, setNotifications } = useData()
  const { user } = useAuth()
  const [open, setOpen] = useState(false)

  const mine = notifications.filter(n => n.userId === 'all' || n.userId === user?.id)
  const unread = mine.filter(n => !n.read).length

  return (
    <div style={{ position: 'relative' }}>
      <button className="btn btn-outline btn-sm" onClick={() => setOpen(o => !o)}>
        <Bell size={16} />
        {unread > 0 && <span className="badge badge-danger" style={{ padding: '1px 6px', fontSize: 11 }}>{unread}</span>}
      </button>
      {open && (
        <div className="card" style={{ position: 'absolute', right: 0, top: 44, width: 310, zIndex: 90, padding: 12 }}>
          <div className="flex-between" style={{ marginBottom: 8 }}>
            <strong>Notifications</strong>
            <div className="flex">
              <button className="btn btn-outline btn-sm" onClick={() => setNotifications(prev => prev.map(n => (n.userId === 'all' || n.userId === user?.id) ? { ...n, read: true } : n))}><Check size={14} /></button>
              <button className="btn btn-outline btn-sm" onClick={() => setNotifications(prev => prev.filter(n => n.userId !== user?.id && n.userId !== 'all'))}><Trash2 size={14} /></button>
            </div>
          </div>
          {mine.length === 0 ? <p className="text-muted">No notifications.</p> : (
            <div style={{ maxHeight: 240, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 8 }}>
              {mine.map(n => (
                <div key={n.id} style={{ padding: 9, borderRadius: 10, background: n.read ? 'transparent' : 'var(--primary-light)', fontSize: 13 }}>
                  <div>{n.text}</div>
                  <div className="text-muted" style={{ fontSize: 11 }}>{n.date}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
