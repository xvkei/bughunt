function HUD({ score, timeLeft, found, total, levelName, mode, onToggleMode }) {
  const urgentColor = timeLeft <= 10 ? '#ff4444' : timeLeft <= 20 ? '#f0c040' : '#39ff14'
  const isReport = mode === 'report'

  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, right: 0,
      background: '#0d0d0d', borderBottom: '1px solid #222',
      padding: '10px 24px', display: 'flex', gap: '24px', alignItems: 'center',
      fontFamily: 'monospace', zIndex: 100, fontSize: '13px'
    }}>
      <span style={{ color: '#555', letterSpacing: '2px', fontSize: '11px' }}>BUGHUNT</span>
      <span style={{ color: '#444' }}>|</span>
      <span style={{ color: '#aaa' }}>📋 <strong style={{ color: '#fff' }}>{levelName}</strong></span>
      <span style={{ color: '#444' }}>|</span>
      <span style={{ color: urgentColor }}>⏱ <strong>{timeLeft}s</strong></span>
      <span style={{ color: '#444' }}>|</span>
      <span style={{ color: '#aaa' }}>🐛 <strong style={{ color: '#fff' }}>{found}/{total}</strong></span>
      <span style={{ color: '#444' }}>|</span>
      <span style={{ color: '#f0c040' }}>⭐ <strong>{score} pts</strong></span>

      <div style={{ marginLeft: 'auto' }}>
        <button onClick={onToggleMode} style={{
          padding: '6px 16px',
          background: isReport ? '#39ff14' : '#1a1a1a',
          color: isReport ? '#000' : '#aaa',
          border: `1px solid ${isReport ? '#39ff14' : '#444'}`,
          borderRadius: '4px', cursor: 'pointer',
          fontFamily: 'monospace', fontSize: '12px', fontWeight: 'bold',
          letterSpacing: '1px',
          boxShadow: isReport ? '0 0 12px rgba(57,255,20,0.4)' : 'none',
          transition: 'all 0.2s'
        }}>
          {isReport ? '🐛 REPORT MODE' : '👁️ BROWSE MODE'}
        </button>
      </div>
    </div>
  )
}

export default HUD