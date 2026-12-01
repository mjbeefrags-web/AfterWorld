import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface Block {
  y: number;
  size: [number, number, number];
}

const CIRCUIT_BLOCKS: Block[] = [
  { y: 0.3, size: [2.6, 0.6, 2.6] },
  { y: 1.8, size: [1.9, 2.4, 1.9] },
  { y: 4.3, size: [1.4, 2.6, 1.4] },
  { y: 6.7, size: [0.95, 1.9, 0.95] },
];

function Rain({ reducedMotion }: { reducedMotion: boolean }) {
  const ref = useRef<THREE.Points>(null);
  const count = 1200;

  const positions = useMemo(() => {
    const array = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      array[i * 3] = (Math.random() - 0.5) * 20;
      array[i * 3 + 1] = Math.random() * 12;
      array[i * 3 + 2] = (Math.random() - 0.5) * 20 - 3;
    }
    return array;
  }, []);

  useFrame((_, delta) => {
    if (!ref.current || reducedMotion) return;
    const attribute = ref.current.geometry.getAttribute('position') as THREE.BufferAttribute;
    const array = attribute.array as Float32Array;
    for (let i = 0; i < count; i += 1) {
      array[i * 3 + 1] -= delta * 9;
      if (array[i * 3 + 1] < 0) {
        array[i * 3 + 1] = 12;
      }
    }
    attribute.needsUpdate = true;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.03} color="#a8cfdf" transparent opacity={0.62} depthWrite={false} sizeAttenuation />
    </points>
  );
}

export default function CircuitWorld({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <group>
      <mesh rotation-x={-Math.PI / 2} position={[0, 0, 0]}>
        <planeGeometry args={[120, 120]} />
        <meshStandardMaterial color="#0a0a0e" roughness={0.34} metalness={0.55} />
      </mesh>

      <mesh rotation-x={-Math.PI / 2} position={[2.1, 0.012, -2.5]}>
        <planeGeometry args={[0.8, 9]} />
        <meshBasicMaterial color="#ff5c35" transparent opacity={0.14} depthWrite={false} blending={THREE.AdditiveBlending} />
      </mesh>

      <mesh rotation-x={-Math.PI / 2} position={[-1.9, 0.014, -2.2]}>
        <planeGeometry args={[0.5, 7]} />
        <meshBasicMaterial color="#4fd8e8" transparent opacity={0.12} depthWrite={false} blending={THREE.AdditiveBlending} />
      </mesh>

      <group position={[0, 0, -5]}>
        {CIRCUIT_BLOCKS.map((block, index) => (
          <group key={block.y}>
            <mesh position={[0, block.y, 0]}>
              <boxGeometry args={block.size} />
              <meshStandardMaterial color="#0b0b10" roughness={0.42} metalness={0.62} />
            </mesh>
            <mesh position={[0, block.y, block.size[2] / 2 + 0.015]} rotation-z={index % 2 === 0 ? 0 : Math.PI}>
              <boxGeometry args={[0.035, block.size[1] * 0.78, 0.02]} />
              <meshBasicMaterial color={index % 2 === 0 ? '#ff5c35' : '#4fd8e8'} />
            </mesh>
          </group>
        ))}

        <mesh position={[0, 8.6, 0]}>
          <cylinderGeometry args={[0.035, 0.07, 2.6, 8]} />
          <meshBasicMaterial color="#ff5c35" />
        </mesh>
      </group>

      <ambientLight intensity={0.5} color="#22131a" />
      <pointLight position={[2.6, 3, -2]} intensity={10} distance={13} color="#ff6a3d" />
      <pointLight position={[-3.2, 2.2, -4]} intensity={8} distance={12} color="#4fd8e8" />
      <directionalLight position={[0, 7, 2]} intensity={0.4} color="#8090a8" />

      <Rain reducedMotion={reducedMotion} />
    </group>
  );
}
