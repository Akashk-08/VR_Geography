import { useRef, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

interface Props {
  targetPosition: [number, number, number];
  onComplete: () => void;
}

export function ZoomTransition({ targetPosition, onComplete }: Props) {
  const { camera } = useThree();
  const progress = useRef(0);
  const startPos = useRef(camera.position.clone());
  const target = new THREE.Vector3(...targetPosition);
  const completed = useRef(false);

  useEffect(() => {
    startPos.current = camera.position.clone();
    progress.current = 0;
    completed.current = false;
  }, [camera.position, targetPosition]);

  useFrame((_state, delta) => {
    if (completed.current) return;

    progress.current = Math.min(progress.current + delta * 0.8, 1);
    const eased = 1 - Math.pow(1 - progress.current, 3); // ease-in-cubic

    camera.position.lerpVectors(startPos.current, target, eased);
    camera.lookAt(0, 0, 0);

    if (progress.current >= 1 && !completed.current) {
      completed.current = true;
      onComplete();
    }
  });

  return null;
}