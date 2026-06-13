"use client";

import { Grid } from "@react-three/drei";
import { BRAND } from "@/lib/theme";

export function TradingGrid() {
  return (
    <Grid
      position={[0, -2.5, -1]}
      args={[40, 40]}
      cellSize={0.5}
      cellThickness={0.5}
      cellColor={BRAND.tealDark}
      sectionSize={2.5}
      sectionThickness={1}
      sectionColor={BRAND.teal}
      fadeDistance={22}
      fadeStrength={1.2}
      infiniteGrid
    />
  );
}
