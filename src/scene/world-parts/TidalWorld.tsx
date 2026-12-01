import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { Dust } from './Dust';

const TIDAL_COLUMNS: Array<[number, number, number, number]> = [
  [-5.4, 1.5, -4.5, 3.2],
  [5.2, 1.5, -5.4, 3.6],
  [-2.6, 1.0, -8.2, 2.4],
  [3.6, 1.0, -8.8, 2.2],
  [-7.2, 1.2, -7.5, 2.8],
];

function CausticLight({ reducedMotion }: { reducedMotion: boolean }) {
  const ref = useRef<THREE.PointLight>(null);

  useFrame((state) => {
    if (!ref.current || reducedMotion) return;
    const t = state.clock.elapsedTime;
    ref.current.position.x = Math.sin(t * 0.3) * 3.4;
    ref.current.position.z = -4 + Math.cos(t * 0.23) * 2.2;
  });

  return <pointLight ref={ref} position={[0, 4.2, -4]} intensity={9} distance={16} color="#66d9e8" />;
}

export default function TidalWorld({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <group>
      <mesh rotation-x={-Math.PI / 2} position={[0, 0, 0]}>
        <planeGeometry args={[120, 120]} />
        <meshStandardMaterial color="#04191d" roughness={0.16} metalness={0.86} />
      </mesh>

      <mesh position={[0, 3.2, -4]}>
        <torusGeometry args={[2.85, 0.12, 14, 56]} />
        <meshStandardMaterial color="#0d3a42" emissive="#0e6b78" emissiveIntensity={0.38} metalness={0.7} roughness={0.28} />
      </mesh>

      <mesh position={[-3.7, 2.2, -6.6]} rotation={[0, 0.4, 0]}>
        <torusGeometry args={[1.5, 0.08, 12, 40]} />
        <meshStandardMaterial color="#0b3038" emissive="#0a5560" emissiveIntensity={0.3} metalness={0.65} roughness={0.3} />
      </mesh>

      <mesh position={[3.9, 2.6, -7.2]} rotation={[0, -0.5, 0]}>
        <torusGeometry args={[1.8, 0.09, 12, 44]} />
        <meshStandardMaterial color="#0b3038" emissive="#0a5560" emissiveIntensity={0.3} metalness={0.65} roughness={0.3} />
      </mesh>

      {TIDAL_COLUMNS.map(([x, y, z, height]) => (
        <mesh key={`${x}-${z}`} position={[x, y, z]}>
          <cylinderGeometry args={[0.24, 0.38, height, 12]} />
          <meshStandardMaterial color="#08262c" roughness={0.5} metalness={0.35} />
        </mesh>
      ))}

      <ambientLight intensity={0.55} color="#0c4854" />
      <directionalLight position={[0, 8, 3]} intensity={1.4} color="#8fe6ef" />
      <CausticLight reducedMotion={reducedMotion} />

      <Dust
        reducedMotion={reducedMotion}
        count={650}
        color="#8fd8e0"
        bounds={[18, 9, 18]}
        speed={0.05}
        size={0.03}
        opacity={0.5}
      />
    </group>
  );
}
