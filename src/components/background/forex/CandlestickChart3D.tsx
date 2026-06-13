"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { BRAND } from "@/lib/theme";
import type { CandleData } from "./useForexChartData";

const CANDLE_WIDTH = 0.14;
const CANDLE_GAP = 0.22;
const SCALE_Y = 120;

interface CandlestickChart3DProps {
  candles: CandleData[];
  animateIn?: boolean;
}

export function CandlestickChart3D({
  candles,
  animateIn = true,
}: CandlestickChart3DProps) {
  const groupRef = useRef<THREE.Group>(null);
  const progressRef = useRef(0);

  const meshes = useMemo(() => {
    const lows = candles.map((c) => c.low);
    const highs = candles.map((c) => c.high);
    const min = Math.min(...lows);
    const max = Math.max(...highs);
    const range = max - min || 0.01;

    const items = candles.map((c, i) => {
      const x = i * CANDLE_GAP - (candles.length * CANDLE_GAP) / 2;
      const bodyTop = Math.max(c.open, c.close);
      const bodyBottom = Math.min(c.open, c.close);
      const bodyHeight = Math.max((bodyTop - bodyBottom) * SCALE_Y, 0.02);
      const bodyY =
        ((bodyBottom - min) / range) * 3 + bodyHeight / 2;
      const wickHeight = (c.high - c.low) * SCALE_Y;
      const wickY = ((c.low - min) / range) * 3 + wickHeight / 2;
      const color = c.bullish ? BRAND.bullish : BRAND.bearish;

      return { x, bodyY, bodyHeight, wickY, wickHeight, color, i };
    });

    return items;
  }, [candles]);

  useFrame((_, delta) => {
    if (!animateIn || !groupRef.current) return;
    progressRef.current = Math.min(progressRef.current + delta * 0.8, 1);
    groupRef.current.scale.y = progressRef.current;
    groupRef.current.position.y = (1 - progressRef.current) * -1.5;
  });

  return (
    <group ref={groupRef} position={[1.2, -0.8, 0]}>
      {meshes.map(({ x, bodyY, bodyHeight, wickY, wickHeight, color, i }) => (
        <group key={i} position={[x, 0, 0]}>
          {/* Wick */}
          <mesh position={[0, wickY, 0]}>
            <boxGeometry args={[0.02, wickHeight, 0.02]} />
            <meshStandardMaterial
              color={color}
              emissive={color}
              emissiveIntensity={0.3}
              metalness={0.4}
              roughness={0.3}
            />
          </mesh>
          {/* Body */}
          <mesh position={[0, bodyY, 0]}>
            <boxGeometry args={[CANDLE_WIDTH, bodyHeight, CANDLE_WIDTH]} />
            <meshStandardMaterial
              color={color}
              emissive={color}
              emissiveIntensity={0.45}
              metalness={0.6}
              roughness={0.2}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
}
