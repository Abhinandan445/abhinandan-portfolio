"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Points, PointMaterial } from "@react-three/drei";
import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import type { Group, Points as ThreePoints } from "three";

function seededRandom(seed: number) {
  const value = Math.sin(seed * 12.9898) * 43758.5453;

  return value - Math.floor(value);
}

function usePrefersReducedMotion() {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setReducedMotion(mediaQuery.matches);

    updatePreference();
    mediaQuery.addEventListener("change", updatePreference);

    return () => mediaQuery.removeEventListener("change", updatePreference);
  }, []);

  return reducedMotion;
}

function ResponsiveCamera() {
  const { camera, viewport } = useThree();

  useEffect(() => {
    camera.position.set(0, 0, viewport.width < 5 ? 6.2 : 5.4);
    camera.updateProjectionMatrix();
  }, [camera, viewport.width]);

  return null;
}

function ParticleField({ reducedMotion }: { reducedMotion: boolean }) {
  const pointsRef = useRef<ThreePoints>(null);
  const particleCount = reducedMotion ? 90 : 240;

  const particles = useMemo(() => {
    const positions = new Float32Array(particleCount * 3);

    for (let index = 0; index < particleCount; index += 1) {
      const radius = 1.7 + seededRandom(index + 11) * 2.5;
      const theta = seededRandom(index + 23) * Math.PI * 2;
      const phi = Math.acos(2 * seededRandom(index + 37) - 1);

      positions[index * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[index * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * 0.72;
      positions[index * 3 + 2] = radius * Math.cos(phi);
    }

    return positions;
  }, [particleCount]);

  useFrame((state) => {
    if (!pointsRef.current || reducedMotion) return;
    const elapsed = state.clock.elapsedTime;

    pointsRef.current.rotation.y = elapsed * 0.035;
    pointsRef.current.rotation.x = Math.sin(elapsed * 0.22) * 0.035;
  });

  return (
    <Points ref={pointsRef} positions={particles} stride={3} frustumCulled>
      <PointMaterial
        transparent
        color="#bae6fd"
        size={0.024}
        sizeAttenuation
        depthWrite={false}
        opacity={0.62}
      />
    </Points>
  );
}

function FloatingSphere({ reducedMotion }: { reducedMotion: boolean }) {
  const groupRef = useRef<Group>(null);

  useFrame((state) => {
    if (!groupRef.current || reducedMotion) return;
    const elapsed = state.clock.elapsedTime;

    groupRef.current.rotation.y = elapsed * 0.18;
    groupRef.current.rotation.x = Math.sin(elapsed * 0.35) * 0.08;
  });

  return (
    <Float
      speed={reducedMotion ? 0 : 1.15}
      rotationIntensity={reducedMotion ? 0 : 0.24}
      floatIntensity={reducedMotion ? 0 : 0.42}
    >
      <group ref={groupRef}>
        <mesh scale={1.28}>
          <sphereGeometry args={[1, 96, 96]} />
          <MeshDistortMaterial
            color="#67e8f9"
            emissive="#075985"
            emissiveIntensity={0.42}
            roughness={0.3}
            metalness={0.18}
            distort={0.16}
            speed={0.55}
          />
        </mesh>
        <mesh scale={1.62}>
          <sphereGeometry args={[1, 64, 64]} />
          <meshBasicMaterial color="#22d3ee" transparent opacity={0.08} depthWrite={false} />
        </mesh>
        <mesh rotation={[0.72, -0.18, 0.36]} scale={1.62}>
          <torusGeometry args={[1, 0.006, 12, 160]} />
          <meshBasicMaterial color="#f0abfc" transparent opacity={0.42} depthWrite={false} />
        </mesh>
        <mesh rotation={[-0.58, 0.28, -0.16]} scale={1.86}>
          <torusGeometry args={[1, 0.005, 12, 160]} />
          <meshBasicMaterial color="#86efac" transparent opacity={0.32} depthWrite={false} />
        </mesh>
      </group>
    </Float>
  );
}

function Scene({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <>
      <ResponsiveCamera />
      <ambientLight intensity={0.72} />
      <pointLight position={[3.6, 2.8, 4]} intensity={16} color="#7dd3fc" />
      <pointLight position={[-3.4, -2.8, 2.2]} intensity={7} color="#f0abfc" />
      <ParticleField reducedMotion={reducedMotion} />
      <FloatingSphere reducedMotion={reducedMotion} />
    </>
  );
}

export function HeroVisualization() {
  const reducedMotion = usePrefersReducedMotion();

  return (
    <div className="hero-visualization relative h-[340px] min-h-[320px] w-full overflow-hidden sm:h-[460px] lg:h-[560px]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_48%,rgba(34,211,238,0.24),transparent_28%),radial-gradient(circle_at_70%_26%,rgba(217,70,239,0.16),transparent_24%),radial-gradient(circle_at_28%_78%,rgba(16,185,129,0.12),transparent_26%)]" />
      <Canvas
        camera={{ position: [0, 0, 5.4], fov: 42 }}
        dpr={[1, 1.55]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        performance={{ min: 0.65 }}
        frameloop={reducedMotion ? "demand" : "always"}
      >
        <Suspense fallback={null}>
          <Scene reducedMotion={reducedMotion} />
        </Suspense>
      </Canvas>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,transparent_38%,rgba(5,7,13,0.34)_72%,rgba(5,7,13,0.72)_100%)]" />
      <div className="pointer-events-none absolute inset-x-10 bottom-8 h-px bg-gradient-to-r from-transparent via-cyan-200/35 to-transparent" />
    </div>
  );
}
