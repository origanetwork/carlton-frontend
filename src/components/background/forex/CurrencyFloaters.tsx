"use client";

import { useRef, useMemo } from "react";
import { Text, Float } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { BRAND } from "@/lib/theme";

const SYMBOLS = ["€", "$", "£", "¥", "₣", "A$"];

export function CurrencyFloaters() {
  const groupRef = useRef<THREE.Group>(null);

  const items = useMemo(
    () =>
      SYMBOLS.map((symbol, i) => ({
        symbol,
        position: [
          -4 + (i % 3) * 3.5,
          -1 + Math.sin(i * 1.2) * 1.5,
          -4 - i * 0.8,
        ] as [number, number, number],
        speed: 0.8 + i * 0.15,
      })),
    [],
  );

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.05) * 0.1;
    }
  });

  return (
    <group ref={groupRef}>
      {items.map(({ symbol, position, speed }, i) => (
        <Float key={symbol} speed={speed} rotationIntensity={0.1} floatIntensity={0.5}>
          <Text
            position={position}
            fontSize={0.35}
            color={BRAND.teal}
            anchorX="center"
            anchorY="middle"
            fillOpacity={0.25}
          >
            {symbol}
          </Text>
        </Float>
      ))}
    </group>
  );
}
