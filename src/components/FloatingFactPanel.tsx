import { Html } from '@react-three/drei';
import type { Location } from '../data/locations';

interface Props {
  location: Location;
  position: [number, number, number];
  onClose: () => void;
  discoveryCount: number;
  totalCount: number;
}

const categoryColors: Record<string, string> = {
  mountain: '#ff9944',
  ocean: '#44aaff',
  desert: '#ffdd44',
  city: '#ff44aa',
  river: '#44ffaa',
};

export function FloatingFactPanel({ location, position, onClose, discoveryCount, totalCount }: Props) {
  const color = categoryColors[location.category] || '#ffffff';

  return (
    <Html position={position} center distanceFactor={2} style={{ pointerEvents: 'auto' }}>
      <div style={{
        width: '320px',
        background: 'rgba(5, 10, 30, 0.95)',
        backdropFilter: 'blur(20px)',
        border: `1px solid ${color}44`,
        borderTop: `3px solid ${color}`,
        borderRadius: '16px',
        padding: '24px',
        color: '#fff',
        fontFamily: 'system-ui, sans-serif',
        boxShadow: `0 0 40px ${color}22`,
      }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
          <div>
            <div style={{ fontSize: '11px', color, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '4px' }}>
              {location.category}
            </div>
            <h2 style={{ fontSize: '20px', fontWeight: 700, margin: 0 }}>{location.name}</h2>
          </div>
          <button onClick={onClose} style={{
            background: 'rgba(255,255,255,0.1)', border: 'none',
            color: '#aaa', width: '28px', height: '28px',
            borderRadius: '50%', cursor: 'pointer', fontSize: '14px',
          }}>✕</button>
        </div>

        {/* Facts */}
        <div style={{ marginBottom: '16px' }}>
          {location.facts.map((fact, i) => (
            <div key={i} style={{
              display: 'flex', gap: '10px', marginBottom: '10px', alignItems: 'flex-start',
            }}>
              <div style={{
                width: '20px', height: '20px', borderRadius: '50%',
                background: `${color}22`, border: `1px solid ${color}66`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '11px', color, flexShrink: 0, marginTop: '1px',
              }}>{i + 1}</div>
              <p style={{ fontSize: '13px', lineHeight: 1.6, margin: 0, color: '#ccc' }}>{fact}</p>
            </div>
          ))}
        </div>

        {/* Progress */}
        <div style={{
          borderTop: '1px solid rgba(255,255,255,0.1)',
          paddingTop: '12px',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        }}>
          <span style={{ fontSize: '12px', color: '#888' }}>
            {discoveryCount} of {totalCount} locations discovered
          </span>
          <div style={{
            background: color, color: '#000',
            padding: '3px 10px', borderRadius: '20px',
            fontSize: '11px', fontWeight: 700,
          }}>
            +100 pts
          </div>
        </div>
      </div>
    </Html>
  );
}