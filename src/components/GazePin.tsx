import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { type Location } from '../data/locations';
import { geoToXYZ } from '../utils/geoToXYZ';

interface Props {
  location: Location;
  onGazeComplete: (loc: Location) => void;
  isDiscovered: boolean;
}

const categoryColors: Record<string, string> = {
  mountain: '#ff9944',
  ocean: '#44aaff',
  desert: '#ffdd44',
  city: '#ff44aa',
  river: '#44ffaa',
};

export function GazePin({ location, onGazeComplete, isDiscovered }: Props) {
  const meshRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const [gazed, setGazed] = useState(false);
  const gazeProgress = useRef(0);
  const completed = useRef(false);
  const [x, y, z] = geoToXYZ(location.lat, location.lng, 1.02);
  const color = categoryColors[location.category] || '#ffffff';

  useFrame((_state, delta) => {
    if (meshRef.current) {
      // Pulse animation
      const pulse = Math.sin(Date.now() * 0.003) * 0.15 + 1;
      meshRef.current.scale.setScalar(isDiscovered ? 0.8 : pulse);
    }
    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 1.5;
    }
    // Gaze fill
    if (gazed && !isDiscovered) {
      gazeProgress.current = Math.min(gazeProgress.current + delta / 1.5, 1);
      if (gazeProgress.current >= 1 && !completed.current) {
        completed.current = true;
        onGazeComplete(location);
      }
    } else if (!gazed) {
      gazeProgress.current = 0;
      completed.current = false;
    }
  });

  return (
    <group position={[x, y, z]}>
      {/* Main pin */}
      <mesh
        ref={meshRef}
        onPointerOver={() => setGazed(true)}
        onPointerOut={() => setGazed(false)}
      >
        <sphereGeometry args={[0.025, 16, 16]} />
        <meshStandardMaterial
          color={isDiscovered ? '#888888' : color}
          emissive={isDiscovered ? '#333333' : color}
          emissiveIntensity={isDiscovered ? 0.2 : gazed ? 2 : 0.8}
        />
      </mesh>

      {/* Spinning ring when gazed */}
      {gazed && !isDiscovered && (
        <mesh ref={ringRef}>
          <torusGeometry args={[0.05, 0.005, 8, 32]} />
          <meshStandardMaterial color={color} emissive={color} emissiveIntensity={2} />
        </mesh>
      )}
    </group>
  );
}