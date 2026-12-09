import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sparkles } from '@react-three/drei';
import { CanvasErrorBoundary, isWebGLAvailable, useInViewport } from './WebGLGuard';

function VortexSphere() {
  const sphereRef = useRef();
  const ring1 = useRef();
  const ring2 = useRef();

  useFrame((_, delta) => {
    if (sphereRef.current) {
      sphereRef.current.rotation.y += delta * 0.18;
      sphereRef.current.rotation.x += delta * 0.08;
    }
    if (ring1.current) ring1.current.rotation.z += delta * 0.28;
    if (ring2.current) ring2.current.rotation.y -= delta * 0.24;
  });

  return (
    <group>
      <mesh ref={sphereRef}>
        <sphereGeometry args={[1.65, 32, 32]} />
        <meshBasicMaterial color="#0F85D9" wireframe transparent opacity={0.22} />
      </mesh>
      <mesh ref={ring1} rotation={[Math.PI / 2.3, 0.25, 0]}>
        <torusGeometry args={[2.5, 0.024, 16, 110]} />
        <meshStandardMaterial
          color="#74BFF4"
          emissive="#0F85D9"
          emissiveIntensity={1.5}
        />
      </mesh>
      <mesh ref={ring2} rotation={[-0.8, 0.6, 0]}>
        <torusGeometry args={[3.0, 0.016, 14, 110]} />
        <meshBasicMaterial color="#0F85D9" transparent opacity={0.45} />
      </mesh>
      <Sparkles count={90} scale={[10, 5, 5]} size={2.3} speed={0.35} color="#74BFF4" />
    </group>
  );
}

export default function CtaScene() {
  const [ref, inView] = useInViewport({ threshold: 0.05 });
  const webglOk = useMemo(() => isWebGLAvailable(), []);

  if (!webglOk) return null;

  return (
    <div ref={ref} className="pointer-events-none absolute inset-0 z-0 opacity-85">
      <CanvasErrorBoundary fallback={null}>
        <Canvas
          frameloop={inView ? 'always' : 'demand'}
          dpr={[1, 1.5]}
          camera={{ position: [0, 0, 5.8], fov: 46 }}
          gl={{ antialias: true, alpha: true }}
        >
          <ambientLight intensity={0.4} />
          <pointLight position={[3, 3, 4]} intensity={2} color="#74BFF4" />
          <VortexSphere />
        </Canvas>
      </CanvasErrorBoundary>
    </div>
  );
}
