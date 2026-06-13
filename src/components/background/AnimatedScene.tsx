"use client";

import { useRef, useMemo, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Float,
  Stars,
  MeshDistortMaterial,
  Grid,
  Line,
  Sparkles,
} from "@react-three/drei";
import * as THREE from "three";

const TEAL = "#205F66";
const TEAL_BRIGHT = "#3CB8C4";
const TEAL_LIGHT = "#5FD4DE";

function FloatingRing({
  position,
  scale = 1,
  speed = 1,
}: {
  position: [number, number, number];
  scale?: number;
  speed?: number;
}) {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.x = state.clock.elapsedTime * 0.12 * speed;
      ref.current.rotation.z = state.clock.elapsedTime * 0.18 * speed;
    }
  });

  return (
    <Float speed={speed * 1.5} rotationIntensity={0.4} floatIntensity={0.6}>
      <mesh ref={ref} position={position} scale={scale}>
        <torusGeometry args={[1.6, 0.1, 24, 100]} />
        <meshStandardMaterial
          color={TEAL}
          emissive={TEAL}
          emissiveIntensity={0.4}
          metalness={0.85}
          roughness={0.15}
        />
      </mesh>
    </Float>
  );
}

function DistortedSphere({
  position,
  scale = 1,
}: {
  position: [number, number, number];
  scale?: number;
}) {
  return (
    <Float speed={1.2} rotationIntensity={0.5} floatIntensity={1}>
      <mesh position={position} scale={scale}>
        <icosahedronGeometry args={[1, 5]} />
        <MeshDistortMaterial
          color={TEAL_BRIGHT}
          emissive={TEAL}
          emissiveIntensity={0.25}
          distort={0.45}
          speed={2.5}
          roughness={0.05}
          metalness={0.7}
          transparent
          opacity={0.65}
        />
      </mesh>
    </Float>
  );
}

function TrendLine() {
  const points = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i <= 24; i++) {
      const x = (i - 12) * 0.35;
      const y = Math.sin(i * 0.4) * 0.3 + i * 0.07 - 0.5;
      pts.push(new THREE.Vector3(x, y, 0));
    }
    return pts;
  }, []);

  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.position.y =
        Math.sin(state.clock.elapsedTime * 0.4) * 0.15 + 0.8;
      groupRef.current.rotation.z =
        Math.sin(state.clock.elapsedTime * 0.2) * 0.05;
    }
  });

  return (
    <group ref={groupRef} position={[1.5, 0, -1.5]} scale={1.2}>
      <Line
        points={points}
        color={TEAL_LIGHT}
        lineWidth={2.5}
        transparent
        opacity={0.85}
      />
      <mesh position={[points[points.length - 1].x, points[points.length - 1].y, 0]}>
        <coneGeometry args={[0.08, 0.2, 4]} />
        <meshStandardMaterial
          color={TEAL_LIGHT}
          emissive={TEAL_BRIGHT}
          emissiveIntensity={0.6}
        />
      </mesh>
    </group>
  );
}

function ParticleField() {
  const count = 300;
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 25;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 18;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 15 - 3;
    }
    return pos;
  }, []);

  const ref = useRef<THREE.Points>(null);

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.elapsedTime * 0.015;
      ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.1) * 0.05;
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.04}
        color={TEAL_BRIGHT}
        transparent
        opacity={0.5}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function CameraRig() {
  useFrame((state) => {
    const t = state.clock.elapsedTime;
    state.camera.position.x = Math.sin(t * 0.15) * 0.8;
    state.camera.position.y = Math.cos(t * 0.1) * 0.4;
    state.camera.lookAt(0, 0, 0);
  });
  return null;
}

function SceneContent() {
  return (
    <>
      <ambientLight intensity={0.25} />
      <pointLight position={[8, 6, 4]} intensity={1} color={TEAL_BRIGHT} />
      <pointLight position={[-6, -3, 2]} intensity={0.5} color={TEAL} />
      <directionalLight position={[0, 5, 5]} intensity={0.3} color={TEAL_LIGHT} />

      <Stars
        radius={60}
        depth={60}
        count={4000}
        factor={3.5}
        saturation={0.2}
        fade
        speed={0.4}
      />

      <Sparkles
        count={80}
        scale={[14, 8, 8]}
        size={2}
        speed={0.3}
        color={TEAL_BRIGHT}
        opacity={0.4}
      />

      <ParticleField />
      <FloatingRing position={[3.5, 1.2, -2]} scale={1} speed={1} />
      <FloatingRing position={[-4, -0.8, -3]} scale={0.7} speed={0.7} />
      <DistortedSphere position={[-3.5, 0.5, -4]} scale={0.9} />
      <DistortedSphere position={[4, -1.5, -5]} scale={0.5} />
      <TrendLine />

      <Grid
        position={[0, -2.8, 0]}
        args={[40, 40]}
        cellSize={0.6}
        cellThickness={0.6}
        cellColor="#164a50"
        sectionSize={3}
        sectionThickness={1.2}
        sectionColor="#205f66"
        fadeDistance={22}
        fadeStrength={1.2}
        infiniteGrid
      />

      <CameraRig />
    </>
  );
}

export function AnimatedScene() {
  return (
    <div className="fixed inset-0 z-0">
      <Canvas
        camera={{ position: [0, 0.5, 7], fov: 55 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        style={{ background: "transparent" }}
      >
        <fog attach="fog" args={["#000000", 6, 28]} />
        <Suspense fallback={null}>
          <SceneContent />
        </Suspense>
      </Canvas>

      <div className="pointer-events-none absolute inset-0">
        <div className="glow-orb animate-aurora absolute -left-20 top-1/4 h-125 w-125 rounded-full bg-primary/30" />
        <div className="glow-orb animate-aurora absolute -right-32 bottom-1/4 h-100400px] rounded-full bg-accent/20" style={{ animationDelay: "-4s" }} />
        <div className="absolute inset-0 bg-linear-to-b from-black/30 via-transparent to-black/90" />
        <div className="absolute inset-0 bg-linear-to-r from-black/50 via-transparent to-black/50" />
        <div className="grid-pattern absolute inset-0 opacity-30" />
      </div>
    </div>
  );
}
