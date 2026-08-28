/* eslint-disable @typescript-eslint/no-unused-vars */
import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';

interface Props {
  onGazeComplete: () => void;
  isActive: boolean;
}

export function GazeSelector({ onGazeComplete, isActive }: Props) {
  const progressRef = useRef(0);
  const [progress, setProgress] = useState(0);
  const completed = useRef(false);

  useFrame((_state, delta) => {
    if (isActive) {
      progressRef.current = Math.min(progressRef.current + delta / 1.5, 1);
      setProgress(progressRef.current);
      if (progressRef.current >= 1 && !completed.current) {
        completed.current = true;
        onGazeComplete();
      }
    } else {
      progressRef.current = 0;
      setProgress(0);
      completed.current = false;
    }
  });

  if (!isActive) return null;

  const circumference = 2 * Math.PI * 20;
  const strokeDashoffset = circumference * (1 - progress);

  return (
    <Html center style={{ pointerEvents: 'none' }}>
      <div style={{ position: 'fixed', top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }}>
        <svg width="60" height="60" viewBox="0 0 60 60">
          <circle cx="30" cy="30" r="20" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="3" />
          <circle
            cx="30" cy="30" r="20"
            fill="none"
            stroke="#44ffdd"
            strokeWidth="3"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            transform="rotate(-90 30 30)"
            style={{ transition: 'stroke-dashoffset 0.05s linear' }}
          />
          <circle cx="30" cy="30" r="3" fill="white" opacity="0.9" />
        </svg>
      </div>
    </Html>
  );
}