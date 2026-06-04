import { useState } from 'react'
import { isBuggedElement } from '../utils/bugGenerator'
import BugReportModal from './BugReportModal'
import Toast from './Toast'

function SignupScreen({ activeBugs, onCorrect, onWrong, mode }) {
  const [selectedElement, setSelectedElement] = useState(null)
  const [toast, setToast] = useState(null)

  function handleClick(elementId) {
    if (mode !== 'report') return
    setSelectedElement(elementId)
  }

  function handleBrowseClick(elementId) {
    if (mode !== 'browse') return
    if (elementId === 'signup-btn') {
      setToast({ message: '⚠️ Please fill in all fields', type: 'warning' })
    }
  }

  function handleSubmit(report) {
    const bug = isBuggedElement(report.element, activeBugs)
    if (bug) onCorrect(bug)
    else onWrong()
    setSelectedElement(null)
  }

  return (
    <div style={{
      marginTop: '60px', display: 'flex', justifyContent: 'center',
      alignItems: 'center', minHeight: 'calc(100vh - 60px)', background: '#0a0a0a'
    }}>
      <div style={{
        background: '#1a1a1a', border: '1px solid #333', borderRadius: '12px',
        padding: '40px', width: '400px', fontFamily: 'monospace'
      }}>
        <h2 id="signup-title"
          onClick={() => { handleClick('signup-title'); handleBrowseClick('signup-title') }}
          style={{ textAlign: 'center', marginBottom: '24px', color: '#fff',
            fontSize: '11px', cursor: 'pointer' }}>
          Create your account
        </h2>

        <label style={{ display: 'block', marginBottom: '6px' }}>Full Name</label>
        <input id="name-input"
          onClick={() => { handleClick('name-input'); handleBrowseClick('name-input') }}
          placeholder="Enter your full name"
          style={{ display: 'block', width: '100%', padding: '10px', marginBottom: '16px',
            background: '#222', color: '#fff', border: '1px solid #555', borderRadius: '4px', cursor: 'pointer' }}
        />

        <label style={{ display: 'block', marginBottom: '6px' }}>Email</label>
        <input id="email-signup"
          onClick={() => { handleClick('email-signup'); handleBrowseClick('email-signup') }}
          placeholder="Enter your email"
          style={{ display: 'block', width: '100%', padding: '10px', marginBottom: '16px',
            background: '#222', color: '#fff', border: '1px solid #555', borderRadius: '4px', cursor: 'pointer' }}
        />

        <label style={{ display: 'block', marginBottom: '6px' }}>Password</label>
        <input id="password-signup" type="password"
          onClick={() => { handleClick('password-signup'); handleBrowseClick('password-signup') }}
          placeholder="Enter your password"
          style={{ display: 'block', width: '100%', padding: '10px', marginBottom: '16px',
            background: '#222', color: '#fff', border: '1px solid #555', borderRadius: '4px', cursor: 'pointer' }}
        />

        <label style={{ display: 'block', marginBottom: '6px' }}>Confirm Password</label>
        <input id="confirm-password"
          onClick={() => { handleClick('confirm-password'); handleBrowseClick('confirm-password') }}
          placeholder="Confirm your password"
          style={{ display: 'block', width: '20px', padding: '10px', marginBottom: '16px',
            background: '#222', color: '#fff', border: '1px solid #555', borderRadius: '4px', cursor: 'pointer' }}
        />

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
          <input type="checkbox" id="terms-checkbox"
            onClick={() => { handleClick('terms-checkbox'); handleBrowseClick('terms-checkbox') }} />
          <label id="terms-label"
            onClick={() => { handleClick('terms-label'); handleBrowseClick('terms-label') }}
            style={{ cursor: 'pointer', textDecoration: 'line-through', fontSize: '13px', color: '#aaa' }}>
            I agree to the Terms and Conditions
          </label>
        </div>

        <button id="signup-btn"
          onClick={() => { handleClick('signup-btn'); handleBrowseClick('signup-btn') }}
          style={{ width: '120%', padding: '12px', background: '#39ff14',
            color: '#000', border: 'none', borderRadius: '4px', cursor: 'pointer',
            fontFamily: 'monospace', fontSize: '15px', fontWeight: 'bold' }}>
          Create Account
        </button>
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

export default SignupScreen