import React, { useState } from 'react'
import { useData } from '../context/DataContext'
import Modal from '../components/Modal'

export default function PhotoGallery() {
  const { gallery } = useData()
  const [cat, setCat] = useState('')
  const [preview, setPreview] = useState(null)

  const filtered = gallery.filter(g => !cat || g.category === cat)

  return (
    <div>
      <div className="flex-between" style={{ marginBottom: 18 }}>
        <h1>Photo Gallery</h1>
        <select className="select" style={{ width: 170 }} value={cat} onChange={e => setCat(e.target.value)}>
          <option value="">All Categories</option><option>Sports</option><option>Classroom</option><option>Cultural</option>
        </select>
      </div>
      <div className="grid grid-3">
        {filtered.map(g => (
          <div key={g.id} className="card" style={{ padding: 0, overflow: 'hidden', cursor: 'pointer' }} onClick={() => setPreview(g)}>
            <img src={g.url} alt={g.title} style={{ width: '100%', height: 180, objectFit: 'cover' }} />
            <div style={{ padding: 12 }}><strong>{g.title}</strong><div className="text-muted">{g.category}</div></div>
          </div>
        ))}
      </div>
      <Modal open={!!preview} title={preview?.title} onClose={() => setPreview(null)}>
        {preview && <img src={preview.url} alt={preview.title} style={{ width: '100%', borderRadius: 10 }} />}
      </Modal>
    </div>
  )
}
