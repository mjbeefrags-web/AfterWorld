import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { CREW_WEBSITE_URL, CREWWW_ART_IMPROVEMENTS } from '../../content/rooms';
import { Dust } from './Dust';
import { makeCrewArtworkTexture } from './crewArtwork';

const BREATH_RADIANS_PER_SECOND = 0.62; // ~6 breaths/min, far below any flash limit.
const BREATH_GLOW_BASE = 8;

function FloatingObject({
  children,
  position,
  rotation = [0, 0, 0],
  phase,
  reducedMotion,
}: {
  children: ReactNode;
  position: [number, number, number];
  rotation?: [number, number, number];
  phase: number;
  reducedMotion: boolean;
}) {
  const object = useRef<THREE.Group>(null);
  const baseY = position[1];

  useFrame((state) => {
    const group = object.current;
    if (!group) return;

    if (reducedMotion) {
      group.position.set(position[0], baseY, position[2]);
      group.rotation.set(rotation[0], rotation[1], rotation[2]);
      return;
    }

    const t = state.clock.elapsedTime;
    group.position.y = baseY + Math.sin(t * 0.38 + phase) * 0.11;
    group.rotation.y = rotation[1] + Math.sin(t * 0.19 + phase) * 0.035;
    group.rotation.z = rotation[2] + Math.cos(t * 0.15 + phase) * 0.012;
  });

  return (
    <group ref={object} position={position} rotation={rotation}>
      {children}
    </group>
  );
}

function CrewObject({
  artwork,
  reducedMotion,
  href,
}: {
  artwork: THREE.Texture;
  reducedMotion: boolean;
  href?: string;
}) {
  const object = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    return () => {
      document.body.style.cursor = '';
    };
  }, []);

  useFrame((_, delta) => {
    const mesh = object.current;
    if (!mesh) return;

    if (reducedMotion) {
      mesh.scale.set(1, 1, 1);
      return;
    }

    const target = hovered ? 1.075 : 1;
    const eased = 1 - Math.exp(-7 * Math.min(delta, 0.1));
    mesh.scale.setScalar(mesh.scale.x + (target - mesh.scale.x) * eased);
  });

  return (
    <mesh
      ref={object}
      name="CREWWW"
      position={[0, 3.25, -4]}
      userData={{ label: 'CREWWW', room: 'CREWWW', href }}
      castShadow
      receiveShadow
      onPointerOver={(event) => {
        event.stopPropagation();
        setHovered(true);
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={(event) => {
        event.stopPropagation();
        setHovered(false);
        document.body.style.cursor = '';
      }}
      onClick={(event) => {
        event.stopPropagation();
        if (href) window.location.assign(href);
      }}
    >
      <boxGeometry args={[2.4, 6.5, 1.4]} />
      <meshPhysicalMaterial
        color="#241c17"
        roughness={0.58}
        metalness={0.28}
        clearcoat={0.22}
        clearcoatRoughness={0.42}
        emissive="#f2c45a"
        emissiveIntensity={0.025}
        map={artwork}
      />
    </mesh>
  );
}

export default function MonolithWorld({ reducedMotion }: { reducedMotion: boolean }) {
  const midground = useRef<THREE.Group>(null);
  const foreground = useRef<THREE.Group>(null);
  const background = useRef<THREE.Group>(null);
  const atmosphere = useRef<THREE.Group>(null);
  const glow = useRef<THREE.PointLight>(null);
  const artwork = useMemo(() => makeCrewArtworkTexture(), []);

  useEffect(() => {
    return () => {
      artwork.dispose();
    };
  }, [artwork]);

  useFrame((state, delta) => {
    const mid = midground.current;
    const light = glow.current;
    if (!mid || !light) return;

    const t = state.clock.elapsedTime;
    const breath = reducedMotion ? 0 : Math.sin(t * BREATH_RADIANS_PER_SECOND);

    // Safe damping; foreground responds more than midground/background.
    const pointerX = reducedMotion ? 0 : state.pointer.x;
    const pointerY = reducedMotion ? 0 : state.pointer.y;
    const ease = reducedMotion ? 1 : 1 - Math.exp(-4.5 * Math.min(delta, 0.1));

    if (reducedMotion) {
      mid.scale.set(1, 1, 1);
      mid.position.set(0, 0, 0);
      light.intensity = BREATH_GLOW_BASE;
      foreground.current?.position.set(0, 0, 0);
      background.current?.position.set(0, 0, 0);
      atmosphere.current?.rotation.set(0, 0, 0);
      return;
    }

    // Midground: original slow breathing + restrained parallax.
    const midX = pointerX * -0.12;
    const midY = breath * 0.5 + pointerY * 0.045;
    mid.position.x += (midX - mid.position.x) * ease;
    mid.position.y += (midY - mid.position.y) * ease;
    mid.position.z += (pointerX * 0.04 - mid.position.z) * ease;
    mid.scale.set(1 + breath * 0.003, 1 + breath * 0.009, 1 + breath * 0.003);
    light.intensity = BREATH_GLOW_BASE + breath * 0.55;

    if (foreground.current) {
      const fgX = pointerX * -0.45;
      const fgY = pointerY * -0.18;
      const fgZ = pointerX * 0.12;
      foreground.current.position.x += (fgX - foreground.current.position.x) * ease;
      foreground.current.position.y += (fgY - foreground.current.position.y) * ease;
      foreground.current.position.z += (fgZ - foreground.current.position.z) * ease;
    }

    if (background.current) {
      const bgX = pointerX * 0.06;
      const bgY = pointerY * -0.03;
      background.current.position.x += (bgX - background.current.position.x) * ease;
      background.current.position.y += (bgY - background.current.position.y) * ease;
    }

    if (atmosphere.current) {
      atmosphere.current.rotation.y = t * 0.008 + pointerX * 0.025;
    }
  });

  return (
    <group name="MonumentalArchitecture">
      <mesh name="ReflectiveFloor" rotation-x={-Math.PI / 2} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[120, 120]} />
        <meshStandardMaterial color="#07050b" roughness={0.16} metalness={0.9} />
      </mesh>

      <group name="Background" ref={background}>
        <mesh name="DistantSilhouette" position={[0, 7, -18]} rotation={[0, 0, Math.PI / 4]}>
          <torusGeometry args={[12, 0.09, 8, 128]} />
          <meshBasicMaterial color="#5d4593" transparent opacity={0.24} />
        </mesh>
        <mesh name="DistantPortal" position={[0, 3.2, -14]}>
          <torusGeometry args={[5.4, 0.08, 12, 128]} />
          <meshBasicMaterial color="#d9a8ff" transparent opacity={0.16} />
        </mesh>
        <mesh position={[-10, 4.5, -16]}>
          <boxGeometry args={[2.4, 8, 2]} />
          <meshStandardMaterial color="#0c0913" roughness={1} metalness={0.1} />
        </mesh>
        <mesh position={[11, 5, -17]}>
          <boxGeometry args={[3, 9, 2.2]} />
          <meshStandardMaterial color="#0a0810" roughness={1} metalness={0.1} />
        </mesh>
        <mesh position={[-5.5, 2.8, -20]} rotation={[0, 0.25, 0.12]}>
          <boxGeometry args={[1.2, 5.8, 1]} />
          <meshBasicMaterial color="#151022" />
        </mesh>
        <mesh position={[6.8, 3.4, -22]} rotation={[0, -0.2, -0.08]}>
          <boxGeometry args={[1.5, 7, 1.2]} />
          <meshBasicMaterial color="#100d19" />
        </mesh>
        <mesh position={[0, 9.4, -20]} rotation={[0, 0, Math.PI / 4]}>
          <torusGeometry args={[7.5, 0.05, 8, 96]} />
          <meshBasicMaterial color="#4c3974" transparent opacity={0.18} />
        </mesh>
      </group>

      <group name="Midground" ref={midground}>
        <CrewObject artwork={artwork} reducedMotion={reducedMotion} href={CREW_WEBSITE_URL} />

        <mesh name="CREWWWInstallation" position={[0, 3.25, -3.29]}>
          <boxGeometry args={[0.045, 5.6, 0.02]} />
          <meshBasicMaterial color="#f2c45a" />
        </mesh>

        <mesh name="IlluminatedPortal" position={[0, 3.25, -4]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.72, 0.025, 12, 96]} />
          <meshBasicMaterial color="#c7d978" transparent opacity={0.55} />
        </mesh>
        <mesh position={[0, 3.25, -4]}>
          <torusGeometry args={[1.28, 0.018, 12, 96]} />
          <meshBasicMaterial color="#d9a8ff" transparent opacity={0.42} />
        </mesh>
        <mesh
          name="CREWWWPortal"
          position={[0, 3.25, -4.05]}
          castShadow
          receiveShadow
          onClick={(event) => {
            event.stopPropagation();
            window.location.assign(CREW_WEBSITE_URL);
          }}
        >
          <torusGeometry args={[3.8, 0.12, 16, 128]} />
          <meshPhysicalMaterial
            color="#d8ad4e"
            emissive="#d9a8ff"
            emissiveIntensity={0.42}
            roughness={0.34}
            metalness={0.38}
            clearcoat={0.32}
            clearcoatRoughness={0.28}
          />
        </mesh>
        <mesh name="PortalOuterFrame" position={[0, 3.25, -4.12]}>
          <torusGeometry args={[4.22, 0.055, 12, 128]} />
          <meshStandardMaterial color="#a98345" emissive="#f2c45a" emissiveIntensity={0.12} roughness={0.38} metalness={0.48} />
        </mesh>
        <mesh name="PortalDepth" position={[0, 3.25, -4.22]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[3.55, 0.035, 10, 96]} />
          <meshBasicMaterial color="#5d4593" transparent opacity={0.32} />
        </mesh>
        <mesh name="PortalBack" position={[0, 3.25, -4.5]}>
          <circleGeometry args={[3.35, 64]} />
          <meshBasicMaterial color="#090512" transparent opacity={0.72} />
        </mesh>
        <group name="CREWWWSolarSystem" position={[0, 3.25, -4.75]}>
          <mesh name="SolarCore"><sphereGeometry args={[0.32, 24, 24]} /><meshBasicMaterial color="#f2c45a" /></mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[1.35, 0.01, 8, 96]} /><meshBasicMaterial color="#d9a8ff" transparent opacity={0.38} /></mesh>
          <mesh rotation={[Math.PI / 2, 0.42, 0]}><torusGeometry args={[2.25, 0.008, 8, 96]} /><meshBasicMaterial color="#63c7cf" transparent opacity={0.26} /></mesh>
          <mesh position={[1.35, 0, 0]}><sphereGeometry args={[0.09, 12, 12]} /><meshBasicMaterial color="#d8ad4e" /></mesh>
          <mesh position={[-2.25, 0.18, 0]}><sphereGeometry args={[0.07, 12, 12]} /><meshBasicMaterial color="#c7d978" /></mesh>
          <mesh position={[0, -2.25, 0]}><sphereGeometry args={[0.06, 12, 12]} /><meshBasicMaterial color="#a98345" /></mesh>
        </group>
        {CREWWW_ART_IMPROVEMENTS.map((label, index) => (
          <mesh key={label} name={`CREWWWArtImprovement${index + 1}`} position={[Math.cos(index * 1.256) * 4.45, 3.25 + Math.sin(index * 1.256) * 3.1, -4.72]} rotation={[0, 0, index * 0.32]}>
            <torusGeometry args={[0.18 + index * 0.018, 0.008, 8, 48]} />
            <meshBasicMaterial color={index % 2 === 0 ? '#f2c45a' : '#d9a8ff'} transparent opacity={0.32} />
          </mesh>
        ))}

        <mesh name="MainPlatform" position={[0, -0.18, -3.8]} castShadow receiveShadow>
          <boxGeometry args={[8.2, 0.28, 7.2]} />
          <meshStandardMaterial color="#0d0a11" roughness={0.28} metalness={0.72} />
        </mesh>
        <mesh name="Stairs" position={[0, -0.36, 1.2]} castShadow receiveShadow>
          <boxGeometry args={[6.2, 0.12, 2.8]} />
          <meshStandardMaterial color="#111015" roughness={0.35} metalness={0.55} />
        </mesh>
        <mesh name="LayeredPlatform" position={[-4.4, 0.25, -5.8]}>
          <boxGeometry args={[2.8, 0.5, 3.2]} />
          <meshStandardMaterial color="#100d14" roughness={0.42} metalness={0.5} />
        </mesh>
        <mesh name="PillarLeft" position={[-3.2, 2.2, -5.4]} castShadow receiveShadow>
          <boxGeometry args={[0.35, 4.4, 0.35]} />
          <meshStandardMaterial color="#141117" roughness={0.65} metalness={0.28} />
        </mesh>
        <mesh name="PillarRight" position={[3.4, 1.8, -5.2]} castShadow receiveShadow>
          <boxGeometry args={[0.4, 3.6, 0.4]} />
          <meshStandardMaterial color="#141117" roughness={0.65} metalness={0.28} />
        </mesh>

        <FloatingObject position={[-5.8, 4.8, -7.2]} rotation={[0.12, 0.32, 0.08]} phase={0.7} reducedMotion={reducedMotion}>
          <mesh name="FloatingMonolithLeft" castShadow receiveShadow>
            <boxGeometry args={[1.15, 3.2, 0.75]} />
            <meshStandardMaterial color="#100d15" roughness={0.58} metalness={0.32} />
          </mesh>
        </FloatingObject>
        <FloatingObject position={[5.9, 4.2, -8.1]} rotation={[-0.1, -0.42, -0.06]} phase={2.1} reducedMotion={reducedMotion}>
          <mesh name="FloatingMonolithRight" castShadow receiveShadow>
            <boxGeometry args={[0.9, 2.7, 0.65]} />
            <meshStandardMaterial color="#0c0a12" roughness={0.62} metalness={0.3} />
          </mesh>
        </FloatingObject>
        <FloatingObject position={[-2.9, 6.4, -8.6]} rotation={[0.2, 0.15, 0.4]} phase={3.4} reducedMotion={reducedMotion}>
          <mesh name="SuspendedFormation" castShadow receiveShadow>
            <torusGeometry args={[0.72, 0.035, 10, 64]} />
            <meshStandardMaterial color="#a98345" emissive="#f2c45a" emissiveIntensity={0.08} roughness={0.42} metalness={0.46} />
          </mesh>
        </FloatingObject>
      </group>

      <group name="Foreground" ref={foreground}>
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
        <FloatingObject position={[-5.4, 3.2, -2.4]} rotation={[0.3, 0.4, 0.2]} phase={0.2} reducedMotion={reducedMotion}>
          <mesh name="FloatingRockLeft" castShadow receiveShadow>
            <icosahedronGeometry args={[0.45, 0]} />
            <meshStandardMaterial color="#1a1513" roughness={0.86} metalness={0.12} />
          </mesh>
        </FloatingObject>
        <FloatingObject position={[5.2, 3.8, -3.1]} rotation={[0.4, -0.3, -0.2]} phase={1.4} reducedMotion={reducedMotion}>
          <mesh name="FloatingRockRight" castShadow receiveShadow>
            <icosahedronGeometry args={[0.38, 0]} />
            <meshStandardMaterial color="#16131a" roughness={0.86} metalness={0.12} />
          </mesh>
        </FloatingObject>
        <mesh name="ForegroundFragment" position={[-2.1, 1.6, 0.4]} rotation={[0.2, -0.3, 0.4]} castShadow receiveShadow>
          <boxGeometry args={[0.32, 0.72, 0.18]} />
          <meshStandardMaterial color="#14121a" roughness={0.74} metalness={0.22} />
        </mesh>
        <mesh name="ForegroundGoldFragment" position={[2.6, 2.4, 0.1]} rotation={[-0.2, 0.4, -0.3]} castShadow>
          <torusGeometry args={[0.22, 0.018, 8, 32]} />
          <meshBasicMaterial color="#f2c45a" transparent opacity={0.45} />
        </mesh>
      </group>

      <group name="Atmosphere" ref={atmosphere}>
        <Dust reducedMotion={reducedMotion} count={700} color="#d9b38c" bounds={[20, 9, 20]} />
        <mesh name="LightShaft" position={[-2.5, 4, -3]} rotation={[0, 0, 0.12]}>
          <planeGeometry args={[1.4, 9]} />
          <meshBasicMaterial color="#f2c45a" transparent opacity={0.04} depthWrite={false} blending={THREE.AdditiveBlending} />
        </mesh>
        <mesh name="VioletShaft" position={[3.2, 3.8, -4]} rotation={[0, 0, -0.1]}>
          <planeGeometry args={[1.1, 8]} />
          <meshBasicMaterial color="#d9a8ff" transparent opacity={0.035} depthWrite={false} blending={THREE.AdditiveBlending} />
        </mesh>
      </group>

      <ambientLight intensity={0.45} color="#7a6150" />
      <directionalLight
        position={[6, 9, 3]}
        intensity={4.2}
        color="#ffb27a"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-near={1}
        shadow-camera-far={32}
        shadow-camera-left={-12}
        shadow-camera-right={12}
        shadow-camera-top={12}
        shadow-camera-bottom={-12}
        shadow-bias={-0.0004}
      />
      <directionalLight position={[-6, 5, -6]} intensity={2.2} color="#6f93b3" />
      <pointLight ref={glow} position={[0, 1.2, -2]} intensity={BREATH_GLOW_BASE} distance={11} color="#f3d47b" />
      <pointLight position={[-3.2, 3.6, -2.2]} intensity={4.5} distance={12} color="#d9a8ff" />
      <pointLight position={[3.4, 1.8, -3.4]} intensity={4} distance={12} color="#c7d978" />
    </group>
  );
}
