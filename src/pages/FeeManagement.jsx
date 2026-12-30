import React, { useState } from 'react'
import { useData } from '../context/DataContext'
import { useAuth } from '../context/AuthContext'
import StatusBadge from '../components/StatusBadge'
import Modal from '../components/Modal'

export default function FeeManagement() {
  const { fees, setFees, payments, setPayments, notify } = useData()
  const { user } = useAuth()
  const [selected, setSelected] = useState(null)
  const [amount, setAmount] = useState(5000)

  const pay = (e) => {
    e.preventDefault()
    const val = Number(amount)
    if (!val || val <= 0) return
    setFees(prev => prev.map(f => {
      if (f.id !== selected.id) return f
      const paid = f.paid + val
      const pending = Math.max(0, f.total - paid)
      return { ...f, paid, pending, status: pending === 0 ? 'Paid' : 'Partial' }
    }))
    setPayments(prev => [{ id: `pay-${Date.now()}`, feeId: selected.id, studentId: selected.studentId, studentName: selected.studentName, amount: val, date: new Date().toISOString().slice(0, 10), method: 'Simulated Payment' }, ...prev])
    notify(`Simulated fee payment of ₹${val.toLocaleString()} received for ${selected.studentName}.`, user?.id)
    setSelected(null)
  }

  return (
    <div>
      <h1 style={{ marginBottom: 16 }}>Fee Management</h1>
      <div className="table-wrap" style={{ marginBottom: 24 }}>
        <table>
          <thead><tr><th>Student</th><th>Total</th><th>Paid</th><th>Pending</th><th>Due Date</th><th>Status</th><th>Action</th></tr></thead>
          <tbody>
            {fees.map(f => (
              <tr key={f.id}>
                <td>{f.studentName}</td><td>₹{f.total.toLocaleString()}</td><td>₹{f.paid.toLocaleString()}</td><td>₹{f.pending.toLocaleString()}</td><td>{f.dueDate}</td>
                <td><StatusBadge status={f.status} /></td>
                <td>{f.pending > 0 && <button className="btn btn-primary btn-sm" onClick={() => { setSelected(f); setAmount(f.pending) }}>Pay Fee</button>}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <h3 style={{ marginBottom: 10 }}>Payment History</h3>
      <div className="table-wrap">
        <table>
          <thead><tr><th>Student</th><th>Amount</th><th>Date</th><th>Method</th></tr></thead>
          <tbody>
            {payments.map(p => <tr key={p.id}><td>{p.studentName}</td><td>₹{p.amount.toLocaleString()}</td><td>{p.date}</td><td>{p.method}</td></tr>)}
          </tbody>
        </table>
      </div>
      <Modal open={!!selected} title={`Simulated Fee Payment: ${selected?.studentName}`} onClose={() => setSelected(null)}>
        <form onSubmit={pay} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <input className="input" type="number" max={selected?.pending} min="100" value={amount} onChange={e => setAmount(e.target.value)} required />
          <button className="btn btn-primary" type="submit">Confirm Simulated Payment</button>
        </form>
      </Modal>
    </div>
  )
}
