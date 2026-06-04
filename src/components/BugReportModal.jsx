import { useState } from 'react'

function BugReportModal({ element, onSubmit, onClose }) {
  const [severity, setSeverity] = useState('low')
  const [type, setType] = useState('visual')
  const [description, setDescription] = useState('')

  function handleSubmit() {
    if (!description.trim()) return
    onSubmit({ element, severity, type, description })
    setDescription('')
  }

  return (
    <div style={{
      position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 200
    }}>
      <div style={{
        background: '#1a1a1a', border: '1px solid #444', borderRadius: '8px',
        padding: '24px', width: '360px', fontFamily: 'monospace'
      }}>
        <h3 style={{ marginBottom: '16px', color: '#f0c040' }}>🐛 File a Bug Report</h3>
        <p style={{ marginBottom: '12px', color: '#aaa', fontSize: '13px' }}>
          Element: <strong style={{ color: '#fff' }}>{element}</strong>
        </p>

        <label>Severity</label>
        <select value={severity} onChange={e => setSeverity(e.target.value)}
          style={{ display: 'block', width: '100%', margin: '6px 0 12px', padding: '6px', background: '#222', color: '#fff', border: '1px solid #555' }}>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>

        <label>Type</label>
        <select value={type} onChange={e => setType(e.target.value)}
          style={{ display: 'block', width: '100%', margin: '6px 0 12px', padding: '6px', background: '#222', color: '#fff', border: '1px solid #555' }}>
          <option value="visual">Visual</option>
          <option value="functional">Functional</option>
        </select>

        <label>Description</label>
        <textarea value={description} onChange={e => setDescription(e.target.value)}
          placeholder="What's wrong with this element?"
          style={{ display: 'block', width: '100%', margin: '6px 0 12px', padding: '8px', background: '#222', color: '#fff', border: '1px solid #555', borderRadius: '4px', resize: 'vertical', minHeight: '80px' }}
        />

        <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
          <button onClick={onClose}
            style={{ padding: '8px 16px', background: '#333', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
            Cancel
          </button>
          <button onClick={handleSubmit}
            style={{ padding: '8px 16px', background: '#f0c040', color: '#000', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>
            Submit Report
          </button>
        </div>
      </div>
    </div>
  )
}

export default BugReportModal