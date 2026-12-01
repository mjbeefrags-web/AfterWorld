import { useMemo } from 'react';
import { Dust } from './Dust';

interface Flower {
  x: number;
  z: number;
  height: number;
  size: number;
  color: string;
}

const BLOOM_CANOPY: Array<[number, number, number, number]> = [
  [0, 5.2, -5, 2.2],
  [-2.2, 4.4, -5.8, 1.4],
  [2.1, 4.6, -4.4, 1.5],
  [-0.8, 6.3, -5.6, 1.2],
  [1.2, 5.8, -6.2, 1.0],
];

export default function BloomWorld({ reducedMotion }: { reducedMotion: boolean }) {
  const flowers = useMemo<Flower[]>(() => {
    return Array.from({ length: 38 }, (_, index) => {
      const angle = (index / 38) * Math.PI * 2 + Math.random() * 0.4;
      const radius = 2.4 + Math.random() * 5.4;
      return {
        x: Math.cos(angle) * radius,
        z: -4 + Math.sin(angle) * radius,
        height: 0.5 + Math.random() * 1.5,
        size: 0.07 + Math.random() * 0.1,
        color: index % 3 === 0 ? '#a06ad6' : '#b8e08a',
      };
    });
  }, []);

  return (
    <group>
      <mesh rotation-x={-Math.PI / 2} position={[0, 0, 0]}>
        <planeGeometry args={[120, 120]} />
        <meshStandardMaterial color="#07110a" roughness={0.98} metalness={0.02} />
      </mesh>

      <mesh position={[0, 2.25, -5]}>
        <cylinderGeometry args={[0.35, 0.65, 4.5, 12]} />
        <meshStandardMaterial color="#131a0e" roughness={0.95} />
      </mesh>

      {BLOOM_CANOPY.map(([x, y, z, radius], index) => (
        <mesh key={`${x}-${y}-${z}`} position={[x, y, z]}>
          <icosahedronGeometry args={[radius, 2]} />
          <meshStandardMaterial
            color={index % 2 === 0 ? '#16281a' : '#1a2c1c'}
            emissive={index % 2 === 0 ? '#4f8a42' : '#3f7a3a'}
            emissiveIntensity={0.22}
            flatShading
            roughness={0.92}
            metalness={0.02}
          />
        </mesh>
      ))}

      {flowers.map((flower, index) => (
        <group key={index}>
          <mesh position={[flower.x, flower.height / 2, flower.z]}>
            <cylinderGeometry args={[0.018, 0.03, flower.height, 5]} />
            <meshStandardMaterial color="#2b3a22" roughness={0.9} />
          </mesh>
          <mesh position={[flower.x, flower.height, flower.z]}>
            <sphereGeometry args={[flower.size, 12, 12]} />
            <meshStandardMaterial color={flower.color} emissive={flower.color} emissiveIntensity={1.4} roughness={0.4} />
          </mesh>
        </group>
      ))}

      <ambientLight intensity={0.65} color="#17301c" />
      <directionalLight position={[0, 8, 2]} intensity={1.1} color="#b8e08a" />
      <pointLight position={[3, 3, -2]} intensity={7} distance={11} color="#ffcf9a" />
      <pointLight position={[-3, 2, -5]} intensity={6} distance={12} color="#8a5cd6" />

      <Dust reducedMotion={reducedMotion} count={550} color="#c9e8a0" bounds={[16, 8, 16]} speed={0.02} size={0.028} opacity={0.45} />
    </group>
  );
}
