import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial } from "@react-three/drei";
import { Suspense, useEffect, useRef, useState } from "react";

function DistortedOrb() {
  const mesh = useRef(null);
  useFrame((state) => {
    if (!mesh.current) return;
    mesh.current.rotation.x = state.clock.elapsedTime * 0.14;
    mesh.current.rotation.y = state.clock.elapsedTime * 0.2;
  });
  return (
    <Float speed={2.2} rotationIntensity={0.45} floatIntensity={0.55}>
      <mesh ref={mesh} position={[0.85, 0.05, 0]} scale={2.05}>
        <icosahedronGeometry args={[1, 12]} />
        <MeshDistortMaterial
          color="#7f1d1d"
          emissive="#2a0505"
          emissiveIntensity={0.55}
          metalness={0.92}
          roughness={0.22}
          distort={0.42}
          speed={2.4}
        />
      </mesh>
    </Float>
  );
}

function TorusAccent() {
  const mesh = useRef(null);
  useFrame((state) => {
    if (!mesh.current) return;
    mesh.current.rotation.x = state.clock.elapsedTime * 0.11;
    mesh.current.rotation.z = state.clock.elapsedTime * 0.09;
  });
  return (
    <Float speed={1.4} rotationIntensity={0.3} floatIntensity={0.38}>
      <mesh ref={mesh} position={[-1.15, -0.35, -0.6]} scale={1}>
        <torusKnotGeometry args={[0.52, 0.16, 96, 24]} />
        <meshStandardMaterial
          color="#b91c1c"
          metalness={0.82}
          roughness={0.18}
          emissive="#450a0a"
          emissiveIntensity={0.4}
        />
      </mesh>
    </Float>
  );
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.32} />
      <directionalLight position={[8, 8, 5]} intensity={1.05} color="#ffe4e6" />
      <pointLight position={[-8, -3, 4]} intensity={0.85} color="#fb7185" />
      <pointLight position={[2, -6, -2]} intensity={0.45} color="#7f1d1d" />
      <Suspense fallback={null}>
        <DistortedOrb />
        <TorusAccent />
      </Suspense>
    </>
  );
}

/**
 * WebGL layer behind the hero glass card (pointer-events none).
 */
export function Hero3D() {
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduceMotion(mq.matches);
    const fn = () => setReduceMotion(mq.matches);
    mq.addEventListener("change", fn);
    return () => mq.removeEventListener("change", fn);
  }, []);

  if (reduceMotion) return null;

  return (
    <div className="pointer-events-none absolute inset-0 z-[1] min-h-[100dvh] w-full opacity-[0.88] md:opacity-100">
      <Canvas
        camera={{ position: [0, 0, 6.8], fov: 42 }}
        gl={{
          alpha: true,
          antialias: true,
          powerPreference: "high-performance",
        }}
        dpr={[1, 2]}
        className="h-full min-h-[100dvh] w-full"
      >
        <Scene />
      </Canvas>
    </div>
  );
}
