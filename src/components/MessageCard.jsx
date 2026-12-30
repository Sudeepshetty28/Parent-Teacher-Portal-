import React from 'react'
import StatusBadge from './StatusBadge'

export default function MessageCard({ msg, onReply, onDelete }) {
  return (
    <div className="card">
      <div className="flex-between" style={{ marginBottom: 6 }}>
        <strong>{msg.subject}</strong>
        <StatusBadge status={msg.read ? 'Read' : 'Pending'} />
      </div>
      <div className="text-muted" style={{ fontSize: 12, marginBottom: 8 }}>
        From: {msg.senderName} → To: {msg.receiverName} • {msg.date}
      </div>
      <p style={{ fontSize: 14, marginBottom: 12 }}>{msg.body}</p>
      <div className="flex">
        {onReply && <button className="btn btn-primary btn-sm" onClick={() => onReply(msg)}>Reply</button>}
        {onDelete && <button className="btn btn-danger btn-sm" onClick={() => onDelete(msg.id)}>Delete</button>}
      </div>
    </div>
  )
}
