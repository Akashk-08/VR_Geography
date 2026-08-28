interface Props {
  score: number;
  discovered: number;
  total: number;
}

export function ScoreBoard({ score, discovered, total }: Props) {
  const percent = Math.round((discovered / total) * 100);

  return (
    <div style={{
      position: 'fixed',
      top: '20px',
      left: '20px',
      background: 'rgba(5,10,30,0.85)',
      backdropFilter: 'blur(12px)',
      border: '1px solid rgba(255,255,255,0.15)',
      borderRadius: '12px',
      padding: '16px 20px',
      color: '#fff',
      fontFamily: 'system-ui, sans-serif',
      zIndex: 200,
      minWidth: '180px',
    }}>
      <div style={{ fontSize: '11px', color: '#888', letterSpacing: '0.1em', marginBottom: '8px' }}>
        EXPLORER SCORE
      </div>
      <div style={{ fontSize: '32px', fontWeight: 700, color: '#44ffdd', marginBottom: '12px' }}>
        {score.toLocaleString()}
      </div>
      <div style={{ fontSize: '12px', color: '#aaa', marginBottom: '6px' }}>
        {discovered}/{total} locations found
      </div>
      {/* Progress bar */}
      <div style={{ background: 'rgba(255,255,255,0.1)', borderRadius: '4px', height: '4px' }}>
        <div style={{
          width: `${percent}%`,
          height: '100%',
          background: 'linear-gradient(90deg, #44ffdd, #44aaff)',
          borderRadius: '4px',
          transition: 'width 0.5s ease',
        }} />
      </div>
      {discovered === total && (
        <div style={{
          marginTop: '12px', textAlign: 'center',
          color: '#ffdd44', fontSize: '13px', fontWeight: 600,
        }}>
          🌍 Explorer Complete!
        </div>
      )}
    </div>
  );
}