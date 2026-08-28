export function CrossHair() {
  return (
    <div style={{
      position: 'fixed',
      top: '50%', left: '50%',
      transform: 'translate(-50%, -50%)',
      width: '12px', height: '12px',
      pointerEvents: 'none',
      zIndex: 300,
    }}>
      <svg width="12" height="12" viewBox="0 0 12 12">
        <circle cx="6" cy="6" r="4" fill="none" stroke="white" strokeWidth="1" opacity="0.8" />
        <circle cx="6" cy="6" r="1" fill="white" opacity="0.9" />
      </svg>
    </div>
  );
}