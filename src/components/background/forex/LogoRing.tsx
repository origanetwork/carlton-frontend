"use client";

import { useRef } from "react";
import { Float } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { BRAND } from "@/lib/theme";

export function LogoRing() {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.x = state.clock.elapsedTime * 0.08;
      ref.current.rotation.y = state.clock.elapsedTime * 0.12;
    }
  });

  return (
    <Float speed={1} rotationIntensity={0.2} floatIntensity={0.4}>
      <mesh ref={ref} position={[2.5, 0.5, -3]} scale={1.4}>
        <torusGeometry args={[2.2, 0.08, 24, 100]} />
        <meshStandardMaterial
          color={BRAND.teal}
          emissive={BRAND.teal}
          emissiveIntensity={0.35}
          metalness={0.85}
          roughness={0.15}
          transparent
          opacity={0.85}
        />
      </mesh>
    </Float>
  );
}
