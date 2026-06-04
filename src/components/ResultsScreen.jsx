function ResultsScreen({ score, found, missed, total, onRestart }) {
  return (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      justifyContent: 'center', minHeight: '100vh', fontFamily: 'monospace',
      background: '#0a0a0a', color: '#fff'
    }}>
      <h1 style={{ fontSize: '48px', marginBottom: '8px' }}>
      {found.length === total ? '🎉 All Bugs Found!' : '🐛 Round Over'}
      </h1>
      <p style={{ color: '#aaa', marginBottom: '32px' }}>Here's your bug report summary</p>

      <div style={{
        background: '#1a1a1a', border: '1px solid #333', borderRadius: '12px',
        padding: '32px', width: '360px', marginBottom: '24px'
      }}>
        <p style={{ fontSize: '24px', marginBottom: '16px' }}>
          ⭐ Final Score: <strong style={{ color: '#f0c040' }}>{score}</strong>
        </p>
        <p style={{ marginBottom: '8px', color: '#4caf50' }}>✅ Bugs found: {found.length}</p>
        <p style={{ marginBottom: '16px', color: '#f44336' }}>❌ Bugs missed: {missed.length}</p>

        {missed.length > 0 && (
          <>
            <p style={{ color: '#aaa', marginBottom: '8px', fontSize: '13px' }}>Missed bugs:</p>
            {missed.map(bug => (
              <div key={bug.id} style={{
                background: '#222', border: '1px solid #444', borderRadius: '6px',
                padding: '8px 12px', marginBottom: '8px', fontSize: '13px'
              }}>
                <strong style={{ color: '#f0c040' }}>{bug.element}</strong>
                <p style={{ color: '#aaa', marginTop: '4px' }}>{bug.description}</p>
              </div>
            ))}
          </>
        )}
      </div>

      <button onClick={onRestart}
        style={{
          padding: '14px 32px', background: '#f0c040', color: '#000',
          border: 'none', borderRadius: '6px', cursor: 'pointer',
          fontFamily: 'monospace', fontSize: '16px', fontWeight: 'bold'
        }}>
        Play Again →
      </button>
    </div>
  )
}

export default ResultsScreen