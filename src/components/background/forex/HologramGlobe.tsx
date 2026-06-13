"use client";

import { useRef, useMemo } from "react";
import { Float } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { BRAND } from "@/lib/theme";

export function HologramGlobe() {
  const globeRef = useRef<THREE.Group>(null);
  const outerRingRef = useRef<THREE.Mesh>(null);
  const middleRingRef = useRef<THREE.Mesh>(null);
  const innerRingRef = useRef<THREE.Mesh>(null);

  // Generate connection points/nodes on the globe
  const nodes = useMemo(() => {
    const pts = [];
    const count = 15;
    for (let i = 0; i < count; i++) {
      const phi = Math.acos(-1 + (2 * i) / count);
      const theta = Math.sqrt(count * Math.PI) * phi;
      const radius = 1.6;

      const x = radius * Math.sin(phi) * Math.cos(theta);
      const y = radius * Math.sin(phi) * Math.sin(theta);
      const z = radius * Math.cos(phi);

      pts.push({
        position: [x, y, z] as [number, number, number],
        pulseSpeed: 1.5 + Math.random() * 1.5,
        offset: Math.random() * Math.PI,
        size: 0.03 + Math.random() * 0.03,
      });
    }
    return pts;
  }, []);

  useFrame((state) => {
    const t = state.clock.elapsedTime;

    if (globeRef.current) {
      globeRef.current.rotation.y = t * 0.06;
      globeRef.current.rotation.x = Math.sin(t * 0.05) * 0.05;
    }
    if (outerRingRef.current) {
      outerRingRef.current.rotation.x = t * 0.15;
      outerRingRef.current.rotation.y = t * 0.1;
    }
    if (middleRingRef.current) {
      middleRingRef.current.rotation.y = -t * 0.18;
      middleRingRef.current.rotation.z = t * 0.12;
    }
    if (innerRingRef.current) {
      innerRingRef.current.rotation.x = -t * 0.1;
      innerRingRef.current.rotation.z = -t * 0.22;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.3}>
      <group position={[2.8, 0.6, -3.5]}>
        {/* Core Wireframe Globe */}
        <group ref={globeRef}>
          <mesh>
            <sphereGeometry args={[1.6, 20, 20]} />
            <meshStandardMaterial
              color={BRAND.teal}
              wireframe
              transparent
              opacity={0.15}
              blending={THREE.AdditiveBlending}
            />
          </mesh>

          {/* Glowing Connection Nodes */}
          {nodes.map((node, i) => (
            <NodePoint key={i} {...node} />
          ))}
        </group>

        {/* Gyroscopic Concentric Hologram Rings */}
        <mesh ref={outerRingRef} scale={1.2}>
          <torusGeometry args={[1.8, 0.015, 8, 64]} />
          <meshStandardMaterial
            color={BRAND.tealBright}
            emissive={BRAND.tealBright}
            emissiveIntensity={0.7}
            transparent
            opacity={0.4}
          />
        </mesh>

        <mesh ref={middleRingRef} scale={1.1} rotation={[Math.PI / 4, 0, 0]}>
          <torusGeometry args={[1.65, 0.01, 8, 64]} />
          <meshStandardMaterial
            color={BRAND.tealGlow}
            emissive={BRAND.tealGlow}
            emissiveIntensity={0.5}
            transparent
            opacity={0.3}
          />
        </mesh>

        <mesh ref={innerRingRef} scale={1.0} rotation={[0, Math.PI / 4, Math.PI / 4]}>
          <torusGeometry args={[1.5, 0.008, 8, 64]} />
          <meshStandardMaterial
            color={BRAND.tealLight}
            emissive={BRAND.tealLight}
            emissiveIntensity={0.9}
            transparent
            opacity={0.6}
          />
        </mesh>
      </group>
    </Float>
  );
}

function NodePoint({
  position,
  pulseSpeed,
  offset,
  size,
}: {
  position: [number, number, number];
  pulseSpeed: number;
  offset: number;
  size: number;
}) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      const scale = 1 + Math.sin(state.clock.elapsedTime * pulseSpeed + offset) * 0.4;
      meshRef.current.scale.setScalar(scale);
    }
  });

  return (
    <mesh ref={meshRef} position={position}>
      <sphereGeometry args={[size, 8, 8]} />
      <meshStandardMaterial
        color={BRAND.tealBright}
        emissive={BRAND.tealBright}
        emissiveIntensity={0.9}
        transparent
        opacity={0.8}
      />
    </mesh>
  );
}
