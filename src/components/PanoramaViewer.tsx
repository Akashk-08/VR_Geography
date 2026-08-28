/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useRef } from 'react';

interface Props {
  locationName: string;
  panoramaUrl: string;
  onExit: () => void;
}

export function PanoramaViewer({ locationName, panoramaUrl, onExit }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const viewerRef = useRef<any>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Dynamically load pannellum CSS
    if (!document.getElementById('pannellum-css')) {
      const link = document.createElement('link');
      link.id = 'pannellum-css';
      link.rel = 'stylesheet';
      link.href = 'https://cdn.jsdelivr.net/npm/pannellum@2.5.6/build/pannellum.css';
      document.head.appendChild(link);
    }

    // Dynamically load pannellum JS
    const loadViewer = () => {
      const pannellum = (window as any).pannellum;
      if (!pannellum || !containerRef.current) return;

      viewerRef.current = pannellum.viewer(containerRef.current, {
        type: 'equirectangular',
        panorama: panoramaUrl,
        autoLoad: true,
        autoRotate: -2,
        compass: false,
        showZoomCtrl: true,
        showFullscreenCtrl: false,
        mouseZoom: true,
        hfov: 100,
        pitch: 0,
        yaw: 0,
      });
    };

    if (!(window as any).pannellum) {
      const script = document.createElement('script');
      script.src = 'https://cdn.jsdelivr.net/npm/pannellum@2.5.6/build/pannellum.js';
      script.onload = loadViewer;
      document.head.appendChild(script);
    } else {
      loadViewer();
    }

    return () => {
      if (viewerRef.current) {
        viewerRef.current.destroy();
        viewerRef.current = null;
      }
    };
  }, [panoramaUrl]);

  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 1000, background: '#000' }}>
      {/* Pannellum viewer */}
      <div ref={containerRef} style={{ width: '100%', height: '100%' }} />

      {/* Top overlay */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0,
        padding: '16px 20px',
        background: 'linear-gradient(to bottom, rgba(0,0,0,0.75), transparent)',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        pointerEvents: 'none', zIndex: 10,
      }}>
        <div style={{
          color: '#fff', fontFamily: 'system-ui',
          fontSize: '18px', fontWeight: 600,
          textShadow: '0 2px 8px rgba(0,0,0,0.9)',
        }}>
          📍 {locationName}
        </div>
      </div>

      {/* Exit button */}
      <button onClick={onExit} style={{
        position: 'absolute', top: 16, right: 20,
        padding: '10px 20px',
        background: 'rgba(255,60,60,0.9)',
        color: '#fff', fontWeight: 600,
        border: 'none', borderRadius: '8px',
        cursor: 'pointer', fontSize: '14px',
        fontFamily: 'system-ui', zIndex: 20,
        boxShadow: '0 2px 12px rgba(0,0,0,0.5)',
      }}>
        ← Exit to Globe
      </button>

      {/* Hint */}
      <div style={{
        position: 'absolute', bottom: 20, left: '50%',
        transform: 'translateX(-50%)',
        color: 'rgba(255,255,255,0.6)',
        fontSize: '13px', fontFamily: 'system-ui',
        textShadow: '0 1px 4px rgba(0,0,0,0.8)',
        pointerEvents: 'none', zIndex: 10,
        whiteSpace: 'nowrap',
      }}>
        Drag to look around • Scroll to zoom • Double-click to zoom in
      </div>
    </div>
  );
}