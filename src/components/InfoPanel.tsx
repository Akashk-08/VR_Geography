import type { Location } from '../data/locations';

interface Props {
  location: Location;
  onClose: () => void;
}

export function InfoPanel({ location, onClose }: Props) {
  return (
    <div style={{
      position: 'fixed',
      right: '24px',
      top: '50%',
      transform: 'translateY(-50%)',
      width: '280px',
      background: 'rgba(10,10,20,0.92)',
      backdropFilter: 'blur(12px)',
      border: '1px solid rgba(255,255,255,0.15)',
      borderRadius: '12px',
      padding: '20px',
      color: '#fff',
      zIndex: 100,
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
        <h2 style={{ fontSize: '16px', fontWeight: 600 }}>{location.name}</h2>
        <button
          onClick={onClose}
          style={{ background: 'none', border: 'none', color: '#aaa', fontSize: '18px', cursor: 'pointer' }}
        >✕</button>
      </div>
      <div style={{ fontSize: '11px', textTransform: 'uppercase', color: '#888', marginBottom: '12px', letterSpacing: '0.08em' }}>
        {location.category}
      </div>
      <ul style={{ paddingLeft: '16px', margin: 0 }}>
        {location.facts.map((fact, i) => (
          <li key={i} style={{ fontSize: '13px', lineHeight: 1.6, marginBottom: '8px', color: '#ddd' }}>
            {fact}
          </li>
        ))}
      </ul>
    </div>
  );
}