import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface DustProps {
  reducedMotion: boolean;
  count?: number;
  color?: string;
  bounds?: [number, number, number];
  centerZ?: number;
  speed?: number;
  size?: number;
  opacity?: number;
}

export function Dust({
  reducedMotion,
  count = 600,
  color = '#d9b38c',
  bounds = [18, 10, 18],
  centerZ = -4,
  speed = 0.025,
  size = 0.035,
  opacity = 0.5,
}: DustProps) {
  const ref = useRef<THREE.Points>(null);
  const [bx, by, bz] = bounds;

  const positions = useMemo(() => {
    const array = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      array[i * 3] = (Math.random() - 0.5) * bx;
      array[i * 3 + 1] = Math.random() * by;
      array[i * 3 + 2] = (Math.random() - 0.5) * bz + centerZ;
    }
    return array;
  }, [bx, by, bz, centerZ, count]);

  useFrame((state) => {
    if (!ref.current || reducedMotion) return;
    ref.current.rotation.y = state.clock.elapsedTime * speed;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={size}
        color={color}
        transparent
        opacity={opacity}
        depthWrite={false}
        sizeAttenuation
      />
    </points>
  );
}
