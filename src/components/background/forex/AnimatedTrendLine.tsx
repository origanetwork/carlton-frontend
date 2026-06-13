"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Line } from "@react-three/drei";
import * as THREE from "three";
import { BRAND } from "@/lib/theme";
import type { CandleData } from "./useForexChartData";

const CANDLE_GAP = 0.22;
const SCALE_Y = 120;

interface AnimatedTrendLineProps {
  candles: CandleData[];
}

export function AnimatedTrendLine({ candles }: AnimatedTrendLineProps) {
  const lineRef = useRef<THREE.Group>(null);

  const points = useMemo(() => {
    const lows = candles.map((c) => c.low);
    const highs = candles.map((c) => c.high);
    const min = Math.min(...lows);
    const max = Math.max(...highs);
    const range = max - min || 0.01;

    return candles.map((c, i) => {
      const x = i * CANDLE_GAP - (candles.length * CANDLE_GAP) / 2 + 1.2;
      const y = ((c.close - min) / range) * 3 - 0.8;
      return new THREE.Vector3(x, y, 0.05);
    });
  }, [candles]);

  useFrame(() => {
    if (lineRef.current) {
      lineRef.current.position.y = Math.sin(Date.now() * 0.001) * 0.05;
    }
  });

  if (points.length < 2) return null;

  return (
    <group ref={lineRef}>
      <Line
        points={points}
        color={BRAND.tealGlow}
        lineWidth={2.5}
        transparent
        opacity={0.9}
      />
      {/* Arrow head at end */}
      {points.length > 1 && (
        <mesh
          position={[
            points[points.length - 1].x + 0.08,
            points[points.length - 1].y + 0.05,
            0.1,
          ]}
          rotation={[0, 0, -0.4]}
        >
          <coneGeometry args={[0.06, 0.15, 4]} />
          <meshStandardMaterial
            color={BRAND.tealGlow}
            emissive={BRAND.tealBright}
            emissiveIntensity={0.8}
          />
        </mesh>
      )}
    </group>
  );
}
