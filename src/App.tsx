import { useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stars, Html } from '@react-three/drei';
import { XR, createXRStore } from '@react-three/xr';
import { Globe } from './components/Globe';
import { GazePin } from './components/GazePin';
import { FloatingFactPanel } from './components/FloatingFactPanel';
import { PanoramaViewer } from './components/PanoramaViewer';
import { ZoomTransition } from './components/ZoomTransition';
import { ScoreBoard } from './components/ScoreBoard';
import { CrossHair } from './components/CrossHair';
import { LOCATIONS, type Location } from './data/locations';

const store = createXRStore();

type AppMode = 'globe' | 'zooming' | 'panorama';

export default function App() {
  const [mode, setMode] = useState<AppMode>('globe');
  const [selected, setSelected] = useState<Location | null>(null);
  const [discovered, setDiscovered] = useState<Set<string>>(new Set());
  const [score, setScore] = useState(0);

  const handleGazeComplete = (loc: Location) => {
    if (!discovered.has(loc.id)) {
      setDiscovered(prev => new Set([...prev, loc.id]));
      setScore(prev => prev + 100);
    }
    setSelected(loc);
  };

  const handleExplore = () => {
    if (!selected) return;
    setMode('zooming');
  };

  const handleZoomComplete = () => {
    setMode('panorama');
  };

  const handleExitPanorama = () => {
    setMode('globe');
    setSelected(null);
  };

  const panelPosition: [number, number, number] = [2.2, 0.5, 0];
  const zoomTarget: [number, number, number] = [0, 0, 1.4];

  return (
    <div style={{ width: '100vw', height: '100vh', background: '#000008' }}>

      {/* HUD — only show on globe mode */}
      {mode === 'globe' && (
        <>
          <CrossHair />
          <ScoreBoard
            score={score}
            discovered={discovered.size}
            total={LOCATIONS.length}
          />
          <button
            onClick={() => store.enterVR()}
            style={{
              position: 'fixed', top: 20, right: 20,
              padding: '10px 20px',
              background: 'rgba(68,255,221,0.15)',
              color: '#44ffdd',
              border: '1px solid rgba(68,255,221,0.4)',
              borderRadius: '8px', cursor: 'pointer',
              zIndex: 200, fontSize: '14px', fontFamily: 'system-ui',
            }}
          >
            Enter VR
          </button>
          <div style={{
            position: 'fixed', bottom: '24px', left: '50%',
            transform: 'translateX(-50%)',
            color: 'rgba(255,255,255,0.4)', fontSize: '13px',
            fontFamily: 'system-ui', pointerEvents: 'none',
          }}>
            Look at a glowing pin to discover · Click "Explore" to visit in VR
          </div>
        </>
      )}

      {/* Panorama exit button */}
      {mode === 'panorama' && (
        <button
          onClick={handleExitPanorama}
          style={{
            position: 'fixed', top: 20, left: '50%',
            transform: 'translateX(-50%)',
            padding: '10px 24px',
            background: 'rgba(255,60,60,0.2)',
            color: '#ff6060',
            border: '1px solid rgba(255,60,60,0.4)',
            borderRadius: '8px', cursor: 'pointer',
            zIndex: 200, fontSize: '14px', fontFamily: 'system-ui',
          }}
        >
          ← Exit Location
        </button>
      )}

      {/* Location name in panorama mode */}
      {mode === 'panorama' && selected && (
        <div style={{
          position: 'fixed', bottom: 24, left: '50%',
          transform: 'translateX(-50%)',
          background: 'rgba(5,10,30,0.85)',
          color: '#fff', padding: '12px 24px',
          borderRadius: '12px', fontFamily: 'system-ui',
          fontSize: '16px', fontWeight: 600,
          border: '1px solid rgba(255,255,255,0.1)',
        }}>
          📍 {selected.name}
        </div>
      )}

      <Canvas camera={{ position: [0, 0, 3], fov: 45 }}>
        <XR store={store}>
          <ambientLight intensity={mode === 'panorama' ? 1 : 0.3} />
          {mode !== 'panorama' && (
            <directionalLight position={[5, 3, 5]} intensity={1.2} />
          )}

          {/* GLOBE MODE */}
          {mode === 'globe' && (
            <>
              <Stars radius={100} depth={50} count={7000} fade speed={0.5} />
              <Globe />
              {LOCATIONS.map((loc) => (
                <GazePin
                  key={loc.id}
                  location={loc}
                  onGazeComplete={handleGazeComplete}
                  isDiscovered={discovered.has(loc.id)}
                />
              ))}
              {selected && (
                <>
                  <FloatingFactPanel
                    location={selected}
                    position={panelPosition}
                    onClose={() => setSelected(null)}
                    discoveryCount={discovered.size}
                    totalCount={LOCATIONS.length}
                  />
                  {/* Explore button as 3D HTML */}
                  {selected && (
                    <Html position={[2.2, -0.4, 0]} center>
                      <button
                        onClick={handleExplore}
                        style={{
                          padding: '10px 24px',
                          background: 'linear-gradient(135deg, #44ffdd, #44aaff)',
                          color: '#000', fontWeight: 700,
                          border: 'none', borderRadius: '8px',
                          cursor: 'pointer', fontSize: '14px',
                          fontFamily: 'system-ui',
                          boxShadow: '0 0 20px rgba(68,255,221,0.4)',
                        }}
                      >
                        🌍 Explore This Location
                      </button>
                    </Html>
                  )}
                </>
              )}
              <OrbitControls
                enableZoom enablePan={false}
                minDistance={1.5} maxDistance={6}
                enableDamping dampingFactor={0.05}
              />
            </>
          )}

          {/* ZOOMING TRANSITION */}
          {mode === 'zooming' && (
            <>
              <Stars radius={100} depth={50} count={7000} fade />
              <Globe />
              <ZoomTransition
                targetPosition={zoomTarget}
                onComplete={handleZoomComplete}
              />
            </>
          )}

          {/* PANORAMA MODE — inside the location */}
        {mode === 'panorama' && selected && (
          <PanoramaViewer
            locationName={selected.name}
            panoramaUrl={selected.panoramaUrl ?? ''}
            onExit={handleExitPanorama}
          />
        )}

        </XR>
      </Canvas>
    </div>
  );
}