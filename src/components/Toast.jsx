import { useEffect, useState } from 'react'

function Toast({ message, type = 'error', onDone }) {
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const t = setTimeout(() => {
      setVisible(false)
      onDone?.()
    }, 2500)
    return () => clearTimeout(t)
  }, [])

  if (!visible) return null

  const colors = {
    error: { bg: '#2a1a1a', border: '#ff4444', text: '#ff4444' },
    warning: { bg: '#2a2a1a', border: '#f0c040', text: '#f0c040' },
    success: { bg: '#1a2a1a', border: '#39ff14', text: '#39ff14' },
  }

  const c = colors[type] || colors.error

  return (
    <div style={{
      position: 'fixed', bottom: '24px', right: '24px',
      background: c.bg, border: `1px solid ${c.border}`,
      color: c.text, padding: '12px 20px', borderRadius: '6px',
      fontFamily: 'monospace', fontSize: '13px', zIndex: 999,
      boxShadow: `0 0 16px ${c.border}44`,
      animation: 'slideIn 0.2s ease-out'
    }}>
      {message}
    </div>
  )
}

export default Toast