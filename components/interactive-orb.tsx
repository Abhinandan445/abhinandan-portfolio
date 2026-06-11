"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, OrbitControls, Stars } from "@react-three/drei";
import { Suspense, useRef } from "react";
import type { Mesh } from "three";

function CoreOrb() {
  const meshRef = useRef<Mesh>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.x = state.clock.elapsedTime * 0.18;
    meshRef.current.rotation.y = state.clock.elapsedTime * 0.28;
  });

  return (
    <Float speed={2.2} rotationIntensity={0.8} floatIntensity={1.1}>
      <mesh ref={meshRef} scale={1.25}>
        <icosahedronGeometry args={[1.45, 5]} />
        <MeshDistortMaterial
          color="#7dd3fc"
          emissive="#0e7490"
          emissiveIntensity={0.38}
          roughness={0.18}
          metalness={0.22}
          distort={0.42}
          speed={1.7}
        />
      </mesh>
      <mesh scale={1.92}>
        <torusGeometry args={[1.18, 0.012, 16, 120]} />
        <meshBasicMaterial color="#f0abfc" transparent opacity={0.72} />
      </mesh>
      <mesh scale={2.25} rotation={[0.8, 0.15, 0.45]}>
        <torusGeometry args={[1.2, 0.01, 16, 120]} />
        <meshBasicMaterial color="#34d399" transparent opacity={0.5} />
      </mesh>
    </Float>
  );
}

export function InteractiveOrb() {
  return (
    <div className="relative h-[360px] min-h-[320px] w-full overflow-hidden rounded-lg border border-white/10 bg-black/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] sm:h-[470px]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(125,211,252,0.22),transparent_32%),radial-gradient(circle_at_80%_20%,rgba(244,114,182,0.18),transparent_24%)]" />
      <Canvas camera={{ position: [0, 0, 5.2], fov: 46 }} dpr={[1, 1.8]}>
        <Suspense fallback={null}>
          <ambientLight intensity={0.55} />
          <pointLight position={[4, 3, 5]} intensity={18} color="#67e8f9" />
          <pointLight position={[-4, -3, 2]} intensity={8} color="#f0abfc" />
          <Stars radius={38} depth={16} count={600} factor={3} saturation={0} fade speed={0.5} />
          <CoreOrb />
          <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.42} />
        </Suspense>
      </Canvas>
      <div className="pointer-events-none absolute inset-x-4 bottom-4 flex items-center justify-between rounded-lg border border-white/10 bg-black/25 px-4 py-3 text-xs text-zinc-300 backdrop-blur-xl">
        <span>Interactive system topology</span>
        <span className="text-cyan-200">React + R3F</span>
      </div>
    </div>
  );
}
