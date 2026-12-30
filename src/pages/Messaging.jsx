import React, { useState } from 'react'
import { useData } from '../context/DataContext'
import { useAuth } from '../context/AuthContext'
import MessageCard from '../components/MessageCard'
import Modal from '../components/Modal'

export default function Messaging() {
  const { messages, setMessages, users, notify } = useData()
  const { user } = useAuth()
  const [open, setOpen] = useState(false)
  const [form, setForm] = useState({ receiverId: 'u-teacher', subject: '', body: '', studentName: 'Aarav Nair' })

  const send = (e) => {
    e.preventDefault()
    const recv = users.find(u => u.id === form.receiverId) || { id: form.receiverId, name: 'Recipient' }
    setMessages(prev => [{
      id: `msg-${Date.now()}`, senderId: user.id, senderName: user.name,
      receiverId: recv.id, receiverName: recv.name, studentName: form.studentName,
      subject: form.subject, body: form.body, date: new Date().toLocaleString(), read: false,
    }, ...prev])
    notify(`New message from ${user.name}: ${form.subject}`, recv.id)
    setOpen(false)
  }

  return (
    <div>
      <div className="flex-between" style={{ marginBottom: 18 }}>
        <h1>Messaging</h1>
        <button className="btn btn-primary" onClick={() => setOpen(true)}>Compose Message</button>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        {messages.map(m => (
          <MessageCard key={m.id} msg={m} onDelete={id => setMessages(prev => prev.filter(x => x.id !== id))} />
        ))}
      </div>
      <Modal open={open} title="Compose Message" onClose={() => setOpen(false)}>
        <form onSubmit={send} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <select className="select" value={form.receiverId} onChange={e => setForm({ ...form, receiverId: e.target.value })}>
            {users.filter(u => u.id !== user.id).map(u => <option key={u.id} value={u.id}>{u.name} ({u.role})</option>)}
          </select>
          <input className="input" placeholder="Subject" value={form.subject} onChange={e => setForm({ ...form, subject: e.target.value })} required />
          <textarea className="textarea" rows={4} placeholder="Write your message..." value={form.body} onChange={e => setForm({ ...form, body: e.target.value })} required />
          <button className="btn btn-primary" type="submit">Send Message</button>
        </form>
      </Modal>
    </div>
  )
}
