import { Suspense, useMemo, useRef } from 'react';
import { Canvas, useFrame, useLoader } from '@react-three/fiber';
import { Float, RoundedBox, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { BRAND } from '../../data/siteData';
import { CanvasErrorBoundary, isWebGLAvailable, useInViewport } from './WebGLGuard';

function LogoBadgeCore() {
  const texture = useLoader(THREE.TextureLoader, BRAND.logoSrc);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 16;

  return (
    <group>
      {/* Matte black precision outer chassis */}
      <RoundedBox args={[2.46, 2.46, 0.2]} radius={0.38} smoothness={6}>
        <meshPhysicalMaterial
          color="#090D16"
          roughness={0.22}
          metalness={0.85}
          clearcoat={0.8}
        />
      </RoundedBox>

      {/* Electric-blue illuminated bevel accent frame */}
      <RoundedBox args={[2.32, 2.32, 0.22]} radius={0.34} smoothness={6}>
        <meshStandardMaterial
          color="#0F85D9"
          emissive="#0F85D9"
          emissiveIntensity={0.45}
          roughness={0.18}
          metalness={0.6}
        />
      </RoundedBox>

      {/* Pure white studio face holding the original logo cleanly */}
      <RoundedBox args={[2.18, 2.18, 0.24]} radius={0.3} smoothness={6}>
        <meshPhysicalMaterial
          color="#FFFFFF"
          roughness={0.12}
          metalness={0.05}
          clearcoat={1}
          clearcoatRoughness={0.08}
        />
      </RoundedBox>

      {/* Front Logo Face (exact original proportions, zero distortion) */}
      <mesh position={[0, 0, 0.126]}>
        <planeGeometry args={[1.86, 1.86]} />
        <meshBasicMaterial map={texture} toneMapped={false} />
      </mesh>

      {/* Back Logo Face */}
      <mesh position={[0, 0, -0.126]} rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[1.86, 1.86]} />
        <meshBasicMaterial map={texture} toneMapped={false} />
      </mesh>
    </group>
  );
}

function LogoBadgeFallbackMesh() {
  return (
    <RoundedBox args={[2.25, 2.25, 0.22]} radius={0.32} smoothness={6}>
      <meshStandardMaterial color="#0F85D9" roughness={0.2} metalness={0.5} />
    </RoundedBox>
  );
}

function NeuralLogoCenterpiece({ pointer }) {
  const groupRef = useRef();
  const outerRingRef = useRef();
  const midRingRef = useRef();
  const innerRingRef = useRef();
  const networkRef = useRef();

  const { nodePositions, linePositions } = useMemo(() => {
    const count = 26;
    const nodes = [];
    const goldenRatio = (1 + Math.sqrt(5)) / 2;

    for (let i = 0; i < count; i++) {
      const theta = (2 * Math.PI * i) / goldenRatio;
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
      const radius = 2.28 + (i % 3) * 0.15;
      nodes.push(
        new THREE.Vector3(
          radius * Math.sin(phi) * Math.cos(theta),
          radius * Math.sin(phi) * Math.sin(theta),
          radius * Math.cos(phi)
        )
      );
    }

    const segments = [];
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        if (nodes[i].distanceTo(nodes[j]) < 2.05) {
          segments.push(
            nodes[i].x,
            nodes[i].y,
            nodes[i].z,
            nodes[j].x,
            nodes[j].y,
            nodes[j].z
          );
        }
      }
    }

    return {
      nodePositions: nodes,
      linePositions: new Float32Array(segments),
    };
  }, []);

  const lineGeo = useMemo(() => {
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));
    return geometry;
  }, [linePositions]);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      // Gentle interactive mouse tilt + subtle oscillation so the logo stays front-facing & legible
      const targetRotY = pointer.current.x * 0.4 + Math.sin(t * 0.65) * 0.18;
      const targetRotX = -pointer.current.y * 0.24 + Math.cos(t * 0.5) * 0.08;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetRotY,
        delta * 3.5
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetRotX,
        delta * 3.5
      );
    }
    if (networkRef.current) {
      networkRef.current.rotation.y += delta * 0.15;
      networkRef.current.rotation.x += delta * 0.05;
    }
    if (outerRingRef.current) {
      outerRingRef.current.rotation.z += delta * 0.28;
    }
    if (midRingRef.current) {
      midRingRef.current.rotation.x -= delta * 0.34;
    }
    if (innerRingRef.current) {
      innerRingRef.current.rotation.y += delta * 0.42;
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {/* Floating 3D Vasundhara Infotech Logo Medallion */}
      <Float speed={2} rotationIntensity={0.12} floatIntensity={0.45}>
        <Suspense fallback={<LogoBadgeFallbackMesh />}>
          <LogoBadgeCore />
        </Suspense>
      </Float>

      {/* Orbiting AI neural network around the logo */}
      <group ref={networkRef}>
        <lineSegments geometry={lineGeo}>
          <lineBasicMaterial color="#0F85D9" transparent opacity={0.38} />
        </lineSegments>

        {nodePositions.map((pos, idx) => (
          <mesh key={idx} position={pos}>
            <sphereGeometry args={[idx % 4 === 0 ? 0.068 : 0.042, 12, 12]} />
            <meshBasicMaterial color={idx % 3 === 0 ? '#090D16' : '#0F85D9'} />
          </mesh>
        ))}
      </group>

      {/* Orbital glass & metallic rings */}
      <mesh ref={outerRingRef} rotation={[Math.PI / 2.5, 0.28, 0]}>
        <torusGeometry args={[2.55, 0.032, 16, 120]} />
        <meshStandardMaterial
          color="#0F85D9"
          emissive="#0F85D9"
          emissiveIntensity={0.65}
          roughness={0.15}
          metalness={0.78}
        />
      </mesh>

      <mesh ref={midRingRef} rotation={[1.05, -0.45, 0.35]}>
        <torusGeometry args={[2.9, 0.022, 16, 120]} />
        <meshStandardMaterial color="#090D16" roughness={0.22} metalness={0.85} />
      </mesh>

      <mesh ref={innerRingRef} rotation={[-0.68, 0.75, 0]}>
        <torusGeometry args={[2.18, 0.016, 12, 100]} />
        <meshBasicMaterial color="#74BFF4" transparent opacity={0.78} />
      </mesh>

      {/* Floating tech accents */}
      <Float speed={2.3} rotationIntensity={1.1} floatIntensity={0.9}>
        <mesh position={[-2.25, 1.45, 0.55]}>
          <octahedronGeometry args={[0.2, 0]} />
          <meshStandardMaterial color="#0F85D9" metalness={0.75} roughness={0.15} />
        </mesh>
      </Float>

      <Float speed={1.9} rotationIntensity={1.3} floatIntensity={0.85}>
        <mesh position={[2.2, -1.45, 0.6]}>
          <boxGeometry args={[0.24, 0.24, 0.24]} />
          <meshStandardMaterial color="#090D16" wireframe />
        </mesh>
      </Float>
    </group>
  );
}

function AmbientParticles({ pointer }) {
  const fieldRef = useRef();

  useFrame((state, delta) => {
    if (fieldRef.current) {
      fieldRef.current.rotation.y = THREE.MathUtils.lerp(
        fieldRef.current.rotation.y,
        pointer.current.x * 0.14 + state.clock.getElapsedTime() * 0.02,
        delta * 2
      );
      fieldRef.current.rotation.x = THREE.MathUtils.lerp(
        fieldRef.current.rotation.x,
        -pointer.current.y * 0.1,
        delta * 2
      );
    }
  });

  return (
    <group ref={fieldRef}>
      <Sparkles
        count={75}
        scale={[8, 7, 6]}
        size={2.3}
        speed={0.32}
        opacity={0.55}
        color="#0F85D9"
      />
      <Sparkles
        count={35}
        scale={[7, 6, 5]}
        size={2.6}
        speed={0.22}
        opacity={0.35}
        color="#090D16"
      />
    </group>
  );
}

function HeroFallback() {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <div className="relative flex h-56 w-56 items-center justify-center rounded-3xl border-2 border-[#0F85D9]/30 bg-white p-6 shadow-[0_25px_60px_rgba(15,133,217,0.2)]">
        <img
          src={BRAND.logoSrc}
          alt={BRAND.logoAlt}
          className="h-full w-full object-contain"
        />
      </div>
    </div>
  );
}

export default function HeroScene({ pointer }) {
  const [containerRef, inView] = useInViewport({ threshold: 0.02 });
  const webglOk = useMemo(() => isWebGLAvailable(), []);

  if (!webglOk) {
    return <HeroFallback />;
  }

  return (
    <div ref={containerRef} className="relative h-[380px] w-full sm:h-[460px] lg:h-[560px]">
      <CanvasErrorBoundary fallback={<HeroFallback />}>
        <Canvas
          frameloop={inView ? 'always' : 'demand'}
          dpr={[1, 1.75]}
          camera={{ position: [0, 0, 7.1], fov: 44 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        >
          <ambientLight intensity={1.0} />
          <pointLight position={[5, 4, 6]} intensity={2.0} color="#74BFF4" />
          <pointLight position={[-5, -3, 4]} intensity={1.4} color="#0F85D9" />
          <directionalLight position={[0, 4, 6]} intensity={1.15} color="#FFFFFF" />

          <NeuralLogoCenterpiece pointer={pointer} />
          <AmbientParticles pointer={pointer} />
        </Canvas>
      </CanvasErrorBoundary>
    </div>
  );
}
