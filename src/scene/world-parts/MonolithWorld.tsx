import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { Dust } from './Dust';
import { makeCrewArtworkTexture } from './crewArtwork';

const BREATH_RADIANS_PER_SECOND = 0.62; // ~6 breaths/min, far below any flash limit.
const BREATH_GLOW_BASE = 8;

export default function MonolithWorld({ reducedMotion }: { reducedMotion: boolean }) {
  const monument = useRef<THREE.Group>(null);
  const glow = useRef<THREE.PointLight>(null);
  const artwork = useMemo(() => makeCrewArtworkTexture(), []);

  useFrame((state) => {
    const group = monument.current;
    const light = glow.current;
    if (!group || !light) return;

    if (reducedMotion) {
      group.scale.set(1, 1, 1);
      group.position.y = 0;
      light.intensity = BREATH_GLOW_BASE;
      return;
    }

    const t = state.clock.elapsedTime;
    const breath = Math.sin(t * BREATH_RADIANS_PER_SECOND);
    const lift = breath * 0.5;
    group.scale.set(1 + breath * 0.003, 1 + breath * 0.009, 1 + breath * 0.003);
    group.position.y = lift;
    light.intensity = BREATH_GLOW_BASE + breath * 0.55;
  });

  return (
    <group>
      <mesh rotation-x={-Math.PI / 2} position={[0, 0, 0]}>
        <planeGeometry args={[120, 120]} />
        <meshStandardMaterial color="#15100c" roughness={0.96} metalness={0.04} />
      </mesh>

      <group ref={monument}>
        <mesh position={[0, 3.25, -4]}>
          <boxGeometry args={[2.4, 6.5, 1.4]} />
          <meshStandardMaterial color="#241c17" roughness={0.78} metalness={0.14} map={artwork} />
        </mesh>

        <mesh position={[0, 3.25, -3.29]}>
          <boxGeometry args={[0.045, 5.6, 0.02]} />
          <meshBasicMaterial color="#e08a4c" />
        </mesh>

        <mesh position={[-4.2, 1.2, -6.5]} rotation={[0, 0.5, 0.05]}>
          <boxGeometry args={[1.1, 2.4, 0.8]} />
          <meshStandardMaterial color="#12100e" roughness={0.9} metalness={0.08} />
        </mesh>

        <mesh position={[4.6, 0.8, -7]} rotation={[0, -0.4, -0.04]}>
          <boxGeometry args={[0.9, 1.6, 0.7]} />
          <meshStandardMaterial color="#12100e" roughness={0.9} metalness={0.08} />
        </mesh>

        <mesh position={[3.4, 1.8, -5.4]} rotation={[0, -0.2, 0.04]}>
          <boxGeometry args={[0.7, 3.6, 0.6]} />
          <meshStandardMaterial color="#17120f" roughness={0.88} metalness={0.1} />
        </mesh>
      </group>

      <ambientLight intensity={0.45} color="#7a6150" />
      <directionalLight position={[6, 9, 3]} intensity={4.2} color="#ffb27a" />
      <directionalLight position={[-6, 5, -6]} intensity={2.2} color="#6f93b3" />
      <pointLight ref={glow} position={[0, 1.2, -2]} intensity={BREATH_GLOW_BASE} distance={11} color="#d8763f" />

      <Dust reducedMotion={reducedMotion} count={700} color="#d9b38c" bounds={[20, 9, 20]} />
    </group>
  );
}
