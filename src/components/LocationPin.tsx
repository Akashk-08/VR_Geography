import { useState } from 'react';
import { Html } from '@react-three/drei';
import type { Location } from '../data/locations';
import { geoToXYZ } from '../utils/geoToXYZ';

interface Props {
  location: Location;
  onSelect: (loc: Location | null) => void;
}

export function LocationPin({ location, onSelect }: Props) {
  const [hovered, setHovered] = useState(false);
  const [x, y, z] = geoToXYZ(location.lat, location.lng, 1.02);

  return (
    <mesh
      position={[x, y, z]}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
      onClick={() => onSelect(location)}
    >
      <sphereGeometry args={[0.02, 16, 16]} />
      <meshStandardMaterial
        color={hovered ? '#ffdd44' : '#ff4444'}
        emissive={hovered ? '#ffdd44' : '#ff2200'}
        emissiveIntensity={hovered ? 1.5 : 0.8}
      />
      {hovered && (
        <Html center distanceFactor={4}>
          <div style={{
            background: 'rgba(0,0,0,0.75)',
            color: '#fff',
            padding: '4px 10px',
            borderRadius: '6px',
            fontSize: '12px',
            whiteSpace: 'nowrap',
            pointerEvents: 'none',
          }}>
            {location.name}
          </div>
        </Html>
      )}
    </mesh>
  );
}