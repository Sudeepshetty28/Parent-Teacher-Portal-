import React from 'react'

export default function StatusBadge({ status }) {
  const s = String(status || '').toLowerCase()
  let cls = 'badge'
  if (['present', 'confirmed', 'paid', 'submitted', 'positive', 'active'].includes(s)) cls += ' badge-success'
  else if (['pending', 'late', 'partial'].includes(s)) cls += ' badge-warning'
  else if (['absent', 'rejected', 'cancelled', 'suspended', 'concern'].includes(s)) cls += ' badge-danger'
  return <span className={cls}>{status}</span>
}
