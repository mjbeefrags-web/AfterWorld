import { Component, useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { PerformanceMonitor } from '@react-three/drei';
import * as THREE from 'three';
import type { ActiveRoomId } from '../content/rooms';
import { useExperience } from '../store';
import { World } from './worlds';
import { CanvasFallback } from './CanvasFallback';

const ATMOSPHERE: Record<
  ActiveRoomId,
  { background: string; fog: string; near: number; far: number }
> = {
  monolith: { background: '#080512', fog: '#120b1d', near: 7, far: 42 },
  tidal: { background: '#031013', fog: '#06252a', near: 5, far: 26 },
  circuit: { background: '#07070b', fog: '#0b0b12', near: 6, far: 30 },
  bloom: { background: '#050d08', fog: '#08160d', near: 6, far: 28 },
  finale: { background: '#040408', fog: '#040408', near: 12, far: 50 },
};

function QualityManager() {
  const setDpr = useThree((state) => state.setDpr);
  return (
    <PerformanceMonitor
      onDecline={() => setDpr(1)}
      onIncline={() => setDpr(1.5)}
      flipflops={3}
      onFallback={() => setDpr(1)}
    />
  );
}

function Atmosphere({ activeRoom }: { activeRoom: ActiveRoomId }) {
  const scene = useThree((state) => state.scene);
  const config = ATMOSPHERE[activeRoom];

  useEffect(() => {
    scene.background = new THREE.Color(config.background);
    scene.fog = new THREE.Fog(config.fog, config.near, config.far);
    return () => {
      scene.fog = null;
    };
  }, [scene, config]);

  return null;
}

function cameraPath(
  room: ActiveRoomId,
  progress: number,
  position: THREE.Vector3,
  look: THREE.Vector3,
): void {
  const p = Math.min(1, Math.max(0, progress));

  switch (room) {
    case 'monolith':
      position.set(0.2 + Math.sin(p * Math.PI) * 0.55, 1.75 - p * 0.35, 8 - p * 3.8);
      look.set(0, 2.7 + p * 0.35, -4);
      break;
    case 'tidal':
      position.set(-1.1 * Math.sin(p * Math.PI), 1.7 + p * 0.3, 8 - p * 4.2);
      look.set(0, 2.4 + p * 0.3, -4);
      break;
    case 'circuit':
      position.set(-2.4 + p * 4.6, 1.7 + p * 0.2, 7.5 - p * 3);
      look.set(0, 3.1, -5);
      break;
    case 'bloom':
      position.set(0.7 * Math.cos(p * Math.PI), 1.5 + p * 0.8, 8 - p * 4);
      look.set(0, 2.3 + p * 0.4, -4);
      break;
    case 'finale':
      position.set(0, 2.4, 12 - p * 2);
      look.set(0, 2.2, 0);
      break;
  }
}

function CameraRig({
  activeRoom,
  entered,
  reducedMotion,
}: {
  activeRoom: ActiveRoomId;
  entered: boolean;
  reducedMotion: boolean;
}) {
  const camera = useThree((state) => state.camera);
  const targetPosition = useRef(new THREE.Vector3(0, 1.7, 8));
  const targetLook = useRef(new THREE.Vector3(0, 2.7, -4));
  const currentLook = useRef(new THREE.Vector3(0, 2.7, -4));

  useEffect(() => {
    cameraPath(activeRoom, entered ? 0 : 0.1, targetPosition.current, targetLook.current);
    camera.position.copy(targetPosition.current);
    currentLook.current.copy(targetLook.current);
    camera.lookAt(currentLook.current);
  }, [activeRoom, camera, entered]);

  useFrame((state, delta) => {
    const progress = useExperience.getState().roomProgress;
    cameraPath(activeRoom, entered ? progress : 0.1, targetPosition.current, targetLook.current);

    if (!entered) {
      const t = state.clock.elapsedTime;
      targetPosition.current.x += Math.sin(t * 0.12) * 0.16;
      targetPosition.current.y += Math.cos(t * 0.09) * 0.06;
    }

    if (reducedMotion) {
      camera.position.copy(targetPosition.current);
      currentLook.current.copy(targetLook.current);
    } else {
      const damping = 1 - Math.exp(-3.2 * Math.min(delta, 0.1));
      camera.position.lerp(targetPosition.current, damping);
      currentLook.current.lerp(targetLook.current, damping);
    }

    camera.lookAt(currentLook.current);
  });

  return null;
}

function supportsWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const context =
      canvas.getContext('webgl2') ??
      canvas.getContext('webgl') ??
      canvas.getContext('experimental-webgl');
    return context !== null;
  } catch {
    return false;
  }
}

interface CanvasBoundaryProps {
  activeRoom: ActiveRoomId;
  children: ReactNode;
}

class CanvasBoundary extends Component<CanvasBoundaryProps, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError(): { failed: boolean } {
    return { failed: true };
  }

  componentDidCatch(error: Error): void {
    console.error('[AFTERWORLD] 3D scene failed; showing the static atmosphere.', error);
  }

  render() {
    if (this.state.failed) {
      return <CanvasFallback activeRoom={this.props.activeRoom} />;
    }
    return this.props.children;
  }
}

interface ExperienceCanvasProps {
  activeRoom: ActiveRoomId;
  reducedMotion: boolean;
  entered: boolean;
}

export function ExperienceCanvas({ activeRoom, reducedMotion, entered }: ExperienceCanvasProps) {
  const webgl = useMemo(supportsWebGL, []);
  const [contextLost, setContextLost] = useState(false);
  const canvasElement = useRef<HTMLCanvasElement | null>(null);

  const onContextLost = useCallback((event: Event) => {
    event.preventDefault();
    setContextLost(true);
  }, []);

  const onContextRestored = useCallback(() => {
    setContextLost(false);
  }, []);

  useEffect(() => {
    return () => {
      canvasElement.current?.removeEventListener('webglcontextlost', onContextLost);
      canvasElement.current?.removeEventListener('webglcontextrestored', onContextRestored);
    };
  }, [onContextLost, onContextRestored]);

  if (!webgl) {
    return <CanvasFallback activeRoom={activeRoom} />;
  }

  return (
    <CanvasBoundary key={activeRoom} activeRoom={activeRoom}>
      <div className="canvas-layer" aria-hidden="true">
        <Canvas
          shadows={activeRoom === 'monolith'}
          dpr={[1, 1.5]}
          gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}
          camera={{ position: [0, 1.7, 8], fov: 42, near: 0.1, far: 90 }}
          onCreated={({ gl }) => {
            gl.toneMapping = THREE.ACESFilmicToneMapping;
            gl.toneMappingExposure = 1.18;
            const canvas = gl.domElement;
            canvasElement.current = canvas;
            canvas.addEventListener('webglcontextlost', onContextLost);
            canvas.addEventListener('webglcontextrestored', onContextRestored);
          }}
        >
          <QualityManager />
          <Atmosphere activeRoom={activeRoom} />
          <CameraRig activeRoom={activeRoom} entered={entered} reducedMotion={reducedMotion} />
          <World activeRoom={activeRoom} reducedMotion={reducedMotion} />
        </Canvas>
        {contextLost ? <CanvasFallback activeRoom={activeRoom} /> : null}
      </div>
    </CanvasBoundary>
  );
}
