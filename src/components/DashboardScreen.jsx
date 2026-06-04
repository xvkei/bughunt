import { useState } from 'react'
import { isBuggedElement } from '../utils/bugGenerator'
import BugReportModal from './BugReportModal'
import Toast from './Toast'

function DashboardScreen({ activeBugs, onCorrect, onWrong, mode }) {
  const [selectedElement, setSelectedElement] = useState(null)
  const [toast, setToast] = useState(null)

  function handleClick(elementId) {
    if (mode !== 'report') return
    setSelectedElement(elementId)
  }

  function handleBrowseClick(elementId) {
    if (mode !== 'browse') return
    if (elementId === 'export-btn') {
      setToast({ message: '⚠️ Export failed: empty dataset', type: 'error' })
    }
    if (elementId === 'sort-btn') {
      setToast({ message: '✓ Sorted by... TIME? (should be USER)', type: 'warning' })
    }
    if (elementId === 'logout-btn') {
      // intentionally does nothing — that's the bug!
    }
    if (elementId === 'search-bar') {
      setToast({ message: '🔍 Searching... (no results ever appear)', type: 'warning' })
    }
  }

  function handleSubmit(report) {
    const bug = isBuggedElement(report.element, activeBugs)
    if (bug) onCorrect(bug)
    else onWrong()
    setSelectedElement(null)
  }

  return (
    <div style={{ marginTop: '60px', minHeight: 'calc(100vh - 60px)', background: '#0a0a0a', fontFamily: 'monospace' }}>

      <div style={{ background: '#1a1a1a', borderBottom: '1px solid #333', padding: '12px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span id="nav-logo"
          onClick={() => { handleClick('nav-logo'); handleBrowseClick('nav-logo') }}
          style={{ fontSize: '20px', fontWeight: 'bold', color: '#39ff14', cursor: 'pointer', display: 'inline-block', transform: 'rotate(180deg)' }}>
          ◈ AppDash
        </span>
        <div style={{ display: 'flex', gap: '12px' }}>
          <input id="search-bar"
            onClick={() => { handleClick('search-bar'); handleBrowseClick('search-bar') }}
            placeholder="Search users..."
            style={{ padding: '6px 12px', background: '#222', color: '#fff', border: '1px solid #444', borderRadius: '4px', cursor: 'pointer', fontFamily: 'monospace' }}
          />
          <button id="logout-btn"
            onClick={() => { handleClick('logout-btn'); handleBrowseClick('logout-btn') }}
            style={{ padding: '6px 14px', background: '#333', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontFamily: 'monospace' }}>
            Logout
          </button>
        </div>
      </div>

      <div id="alert-banner"
        onClick={() => { handleClick('alert-banner'); handleBrowseClick('alert-banner') }}
        style={{ background: '#f0c040', color: '#000', padding: '20px 24px', cursor: 'pointer',
          marginBottom: '-30px', position: 'relative', zIndex: 10 }}>
        ⚠️ System maintenance scheduled for tonight at 12am.
      </div>

      <div style={{ padding: '32px 24px' }}>
        <div style={{ display: 'flex', gap: '16px', marginBottom: '24px' }}>
          {[
            { label: 'Total Users', value: '99999999999999', id: 'stats-card' },
            { label: 'Active Now', value: '142', id: null },
            { label: 'Revenue', value: '$48,200', id: null },
          ].map((card, i) => (
            <div key={i} id={card.id}
              onClick={() => { if (card.id) { handleClick(card.id); handleBrowseClick(card.id) } }}
              style={{ flex: 1, background: '#1a1a1a', border: '1px solid #333', borderRadius: '8px',
                padding: '16px', cursor: card.id ? 'pointer' : 'default', overflow: 'hidden', whiteSpace: 'nowrap' }}>
              <p style={{ color: '#aaa', fontSize: '12px', marginBottom: '6px' }}>{card.label}</p>
              <p style={{ fontSize: '22px', fontWeight: 'bold', color: '#fff' }}>{card.value}</p>
            </div>
          ))}
        </div>

        <div style={{ background: '#1a1a1a', border: '1px solid #333', borderRadius: '8px', overflow: 'hidden' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 16px', borderBottom: '1px solid #333' }}>
            <span style={{ color: '#fff', fontWeight: 'bold' }}>Recent Activity</span>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button id="sort-btn"
                onClick={() => { handleClick('sort-btn'); handleBrowseClick('sort-btn') }}
                style={{ padding: '4px 10px', background: '#222', color: '#fff', border: '1px solid #444', borderRadius: '4px', cursor: 'pointer', fontFamily: 'monospace', fontSize: '12px' }}>
                Sort ↕
              </button>
              <button id="export-btn"
                onClick={() => { handleClick('export-btn'); handleBrowseClick('export-btn') }}
                style={{ padding: '4px 10px', background: '#222', color: '#fff', border: '1px solid #444', borderRadius: '4px', cursor: 'pointer', fontFamily: 'monospace', fontSize: '12px' }}>
                Export
              </button>
            </div>
          </div>

          <div id="table-header"
            onClick={() => { handleClick('table-header'); handleBrowseClick('table-header') }}
            style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', padding: '10px 16px',
              background: '#1a1a1a', color: '#ccc', fontSize: '12px', cursor: 'pointer' }}>
            <span>USER</span><span>ACTION</span><span>TIME</span>
          </div>

          {[
            ['alice@email.com', 'Logged in', '2 min ago'],
            ['bob@email.com', 'Exported report', '5 min ago'],
            ['carol@email.com', 'Updated profile', '12 min ago'],
          ].map(([user, action, time], i) => (
            <div key={i} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr',
              padding: '10px 16px', borderTop: '1px solid #222', fontSize: '13px', color: '#aaa' }}>
              <span>{user}</span><span>{action}</span><span>{time}</span>
            </div>
          ))}
        </div>
      </div>

      {selectedElement && (
        <BugReportModal
          element={selectedElement}
          onSubmit={handleSubmit}
          onClose={() => setSelectedElement(null)}
        />
      )}

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onDone={() => setToast(null)}
        />
      )}
    </div>
  )
}

export default DashboardScreen