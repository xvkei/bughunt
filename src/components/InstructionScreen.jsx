function InstructionScreen({ onStart }) {
  return (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      justifyContent: 'center', minHeight: '100vh',
      background: '#0a0a0a', fontFamily: 'monospace', color: '#fff',
      padding: '24px'
    }}>
      <div style={{
        border: '1px solid #39ff14', borderRadius: '12px',
        padding: '40px', maxWidth: '480px', width: '100%',
        boxShadow: '0 0 30px rgba(57,255,20,0.15)'
      }}>
        <h1 style={{ fontSize: '32px', color: '#39ff14', marginBottom: '8px', textAlign: 'center' }}>
          🐛 BUGHUNT
        </h1>
        <p style={{ color: '#666', textAlign: 'center', marginBottom: '32px', fontSize: '13px' }}>
          QA SIMULATION v1.0
        </p>

        <h3 style={{ color: '#f0c040', marginBottom: '16px' }}>HOW TO PLAY</h3>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '32px' }}>
          {[
            ['01', 'A fake UI will appear on screen — it looks normal but has hidden bugs planted in it.'],
            ['02', 'Click on any element you think is buggy.'],
            ['03', 'Fill out the bug report: severity, type, and a short description.'],
            ['04', 'Hit Submit Report. Correct = +100pts. Wrong element = -25pts.'],
            ['05', 'Find as many bugs as you can before the timer runs out!'],
          ].map(([num, text]) => (
            <div key={num} style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
              <span style={{ color: '#39ff14', minWidth: '28px', fontSize: '12px', marginTop: '2px' }}>{num}</span>
              <p style={{ color: '#ccc', fontSize: '14px', lineHeight: '1.5' }}>{text}</p>
            </div>
          ))}
        </div>

        <div style={{
          background: '#111', border: '1px solid #333', borderRadius: '8px',
          padding: '12px 16px', marginBottom: '32px', fontSize: '13px', color: '#888'
        }}>
          💡 Tip: not every element is bugged — wrong clicks cost you points!
        </div>

        <button onClick={onStart} style={{
          width: '100%', padding: '14px',
          background: '#39ff14', color: '#000',
          border: 'none', borderRadius: '6px', cursor: 'pointer',
          fontFamily: 'monospace', fontSize: '16px', fontWeight: 'bold',
          letterSpacing: '2px', transition: 'opacity 0.2s'
        }}
          onMouseEnter={e => e.target.style.opacity = '0.85'}
          onMouseLeave={e => e.target.style.opacity = '1'}
        >
          START HUNTING →
        </button>
      </div>
    </div>
  )
}

export default InstructionScreen