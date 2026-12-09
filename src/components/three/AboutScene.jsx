import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, OrbitControls, Sparkles } from '@react-three/drei';
import { CanvasErrorBoundary, isWebGLAvailable, useInViewport } from './WebGLGuard';

function CollaborationSculpture() {
  const coreRef = useRef();
  const ringARef = useRef();
  const ringBRef = useRef();

  useFrame((_, delta) => {
    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.25;
      coreRef.current.rotation.x += delta * 0.12;
    }
    if (ringARef.current) {
      ringARef.current.rotation.z += delta * 0.35;
    }
    if (ringBRef.current) {
      ringBRef.current.rotation.x -= delta * 0.28;
    }
  });

  return (
    <group>
      {/* Interlocking dual orbital rings in Electric Blue & Matte Black */}
      <mesh ref={ringARef} rotation={[0.6, 0.4, 0]}>
        <torusGeometry args={[2.0, 0.048, 20, 100]} />
        <meshStandardMaterial
          color="#0F85D9"
          emissive="#0F85D9"
          emissiveIntensity={0.65}
          metalness={0.8}
          roughness={0.15}
        />
      </mesh>

      <mesh ref={ringBRef} rotation={[-0.7, 0.9, 0.3]}>
        <torusGeometry args={[1.65, 0.036, 20, 100]} />
        <meshStandardMaterial
          color="#090D16"
          metalness={0.85}
          roughness={0.2}
        />
      </mesh>

      {/* Central crystal AI core */}
      <Float speed={2} rotationIntensity={0.5} floatIntensity={0.6}>
        <mesh ref={coreRef}>
          <icosahedronGeometry args={[0.92, 1]} />
          <meshPhysicalMaterial
            color="#0F85D9"
            emissive="#094a80"
            emissiveIntensity={0.55}
            roughness={0.15}
            metalness={0.45}
            clearcoat={1}
          />
        </mesh>
        <mesh>
          <icosahedronGeometry args={[1.18, 1]} />
          <meshBasicMaterial color="#090D16" wireframe transparent opacity={0.32} />
        </mesh>
      </Float>

      {/* Collaborating satellite nodes */}
      {[
        [1.9, 0.8, 0.6],
        [-1.85, -0.7, 0.5],
        [0.4, -1.7, -0.8],
        [-0.8, 1.5, -0.6],
      ].map((pos, idx) => (
        <Float key={idx} speed={1.8 + idx * 0.25} floatIntensity={0.7}>
          <mesh position={pos}>
            <octahedronGeometry args={[0.18, 0]} />
            <meshStandardMaterial
              color={idx % 2 === 0 ? '#0F85D9' : '#090D16'}
              metalness={0.75}
              roughness={0.2}
            />
          </mesh>
        </Float>
      ))}

      <Sparkles count={45} scale={5} size={2} speed={0.3} color="#0F85D9" opacity={0.6} />
    </group>
  );
}

export default function AboutScene() {
  const [ref, inView] = useInViewport({ threshold: 0.05 });
  const webglOk = useMemo(() => isWebGLAvailable(), []);

  if (!webglOk) {
    return (
      <div className="flex h-full w-full items-center justify-center">
        <div className="h-36 w-36 rounded-full bg-gradient-to-tr from-[#0F85D9]/30 to-[#74BFF4]/20 ring-1 ring-[#0F85D9]/30" />
      </div>
    );
  }

  return (
    <div ref={ref} className="relative h-[260px] w-full cursor-grab active:cursor-grabbing">
      <CanvasErrorBoundary fallback={null}>
        <Canvas
          frameloop={inView ? 'always' : 'demand'}
          dpr={[1, 1.75]}
          camera={{ position: [0, 0, 5.4], fov: 45 }}
          gl={{ antialias: true, alpha: true }}
        >
          <ambientLight intensity={0.95} />
          <pointLight position={[4, 4, 4]} intensity={2.0} color="#74BFF4" />
          <pointLight position={[-4, -3, 2]} intensity={1.4} color="#0F85D9" />
          <CollaborationSculpture />
          <OrbitControls
            enableZoom={false}
            enablePan={false}
            autoRotate
            autoRotateSpeed={0.8}
          />
        </Canvas>
      </CanvasErrorBoundary>
    </div>
  );
}
