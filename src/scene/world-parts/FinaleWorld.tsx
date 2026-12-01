import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { Dust } from './Dust';

const FINALE_ORBS: Array<{ position: [number, number, number]; color: string }> = [
  { position: [-6, 2.5, -6], color: '#d07a45' },
  { position: [-2, 3.4, -8], color: '#63c7cf' },
  { position: [2, 2.2, -7], color: '#ff5c35' },
  { position: [6, 3, -5], color: '#b8e08a' },
];

export default function FinaleWorld({ reducedMotion }: { reducedMotion: boolean }) {
  const group = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!group.current || reducedMotion) return;
    group.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.06) * 0.08;
  });

  return (
    <group>
      <ambientLight intensity={0.35} color="#203044" />
      <Dust
        reducedMotion={reducedMotion}
        count={1100}
        color="#b9c7d6"
        bounds={[34, 22, 34]}
        centerZ={-6}
        speed={0.005}
        size={0.05}
        opacity={0.55}
      />

      <group ref={group}>
        {FINALE_ORBS.map((orb) => (
          <group key={orb.color} position={orb.position}>
            <mesh>
              <sphereGeometry args={[0.32, 18, 18]} />
              <meshStandardMaterial color={orb.color} emissive={orb.color} emissiveIntensity={1.8} roughness={0.35} />
            </mesh>
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[0.72, 0.006, 8, 64]} />
              <meshBasicMaterial color={orb.color} transparent opacity={0.5} />
            </mesh>
            <pointLight intensity={3} distance={8} color={orb.color} />
          </group>
        ))}
      </group>
    </group>
  );
}
