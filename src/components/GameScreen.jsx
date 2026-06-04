import { useState } from 'react'
import { isBuggedElement } from '../utils/bugGenerator'
import BugReportModal from './BugReportModal'
import Toast from './Toast'

function GameScreen({ activeBugs, onCorrect, onWrong, mode }) {
  const [selectedElement, setSelectedElement] = useState(null)
  const [toast, setToast] = useState(null)
  const [errorVisible, setErrorVisible] = useState(false)

  function handleClick(elementId) {
    if (mode !== 'report') return
    setSelectedElement(elementId)
  }

  function handleBrowseClick(elementId) {
    if (mode !== 'browse') return
    if (elementId === 'submit-btn') {
      setErrorVisible(true)
      setToast({ message: '⚠️ Invalid credentials. Please try again.', type: 'error' })
    }
    if (elementId === 'forgot-link') {
      // intentionally does nothing — that's the bug!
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
        padding: '40px', width: '380px', fontFamily: 'monospace'
      }}>
        {/* logo */}
        <div id="logo"
          onClick={() => { handleClick('logo'); handleBrowseClick('logo') }}
          style={{ textAlign: 'center', marginBottom: '24px', fontSize: '28px',
            fontWeight: 'bold', color: '#f0c040', transform: 'scaleX(2)', cursor: 'pointer' }}>
          🐛 BugApp
        </div>

        {/* username label */}
        <label id="username-label"
          onClick={() => { handleClick('username-label'); handleBrowseClick('username-label') }}
          style={{ display: 'block', marginBottom: '16px', marginLeft: '40px', cursor: 'pointer' }}>
          Email
        </label>

        {/* email input */}
        <input id="email-input"
          onClick={() => { handleClick('email-input'); handleBrowseClick('email-input') }}
          placeholder="Enter your email"
          style={{ display: 'block', width: '100%', padding: '10px', marginBottom: '16px',
            background: '#222', color: '#fff', border: '1px solid #555', borderRadius: '4px', cursor: 'pointer' }}
        />

        {/* password input */}
        <label style={{ display: 'block', marginBottom: '6px' }}>Password</label>
        <input id="password-input" type="text"
          onClick={() => { handleClick('password-input'); handleBrowseClick('password-input') }}
          placeholder="Enter your password"
          style={{ display: 'block', width: '100%', padding: '10px', marginBottom: '8px',
            background: '#222', color: '#fff', border: '1px solid #555', borderRadius: '4px', cursor: 'pointer' }}
        />

        {/* remember me */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
          <input type="checkbox" id="remember-me"
            onClick={() => { handleClick('remember-me'); handleBrowseClick('remember-me') }} />
          <label htmlFor="remember-me" style={{ cursor: 'pointer' }}>Remember me</label>
        </div>

        {/* error msg — hidden until login clicked */}
        <div id="error-msg"
          onClick={() => { handleClick('error-msg'); handleBrowseClick('error-msg') }}
          style={{
            marginBottom: '12px', padding: '8px', borderRadius: '4px',
            fontSize: '13px', cursor: 'pointer',
            color: errorVisible ? '#1a1a1a' : 'transparent',
            background: '#1a1a1a',
            border: errorVisible ? '1px solid #333' : '1px solid transparent',
            transition: 'all 0.3s'
          }}>
          Invalid credentials. Please try again.
        </div>

        {/* submit button */}
        <button id="submit-btn"
          onClick={() => { handleClick('submit-btn'); handleBrowseClick('submit-btn') }}
          style={{ width: '100%', padding: '12px', background: '#2a2a2a',
            color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer',
            fontFamily: 'monospace', fontSize: '15px' }}>
          Log In
        </button>

        {/* forgot link */}
        <div style={{ textAlign: 'center', marginTop: '16px' }}>
          <span id="forgot-link"
            onClick={() => { handleClick('forgot-link'); handleBrowseClick('forgot-link') }}
            style={{ color: '#f0c040', cursor: 'pointer', textDecoration: 'underline' }}>
            Forgot password?
          </span>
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

export default GameScreen