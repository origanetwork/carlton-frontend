"use client";

import { Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Sparkles, Stars } from "@react-three/drei";
import { useForexPair } from "@/context/ForexPairContext";
import { BRAND } from "@/lib/theme";
import { useForexChartData } from "./forex/useForexChartData";
import { CandlestickChart3D } from "./forex/CandlestickChart3D";
import { AnimatedTrendLine } from "./forex/AnimatedTrendLine";
import { TradingGrid } from "./forex/TradingGrid";
import { HologramGlobe } from "./forex/HologramGlobe";
import { CurrencyFloaters } from "./forex/CurrencyFloaters";

function SceneContent() {
  const { pairIndex } = useForexPair();
  const candles = useForexChartData(pairIndex, 28);

  useFrame((state) => {
    const mouse = (window as Window & { __forexMouse?: { x: number; y: number } })
      .__forexMouse;
    const mx = mouse?.x ?? 0;
    const my = mouse?.y ?? 0;
    state.camera.position.x = mx * 0.8;
    state.camera.position.y = 0.3 + my * 0.4;
    state.camera.lookAt(1.2, -0.2, 0);
  });

  return (
    <>
      <ambientLight intensity={0.2} />
      <pointLight position={[6, 4, 4]} intensity={1.2} color={BRAND.tealBright} />
      <pointLight position={[-4, -2, 2]} intensity={0.4} color={BRAND.teal} />
      <directionalLight position={[0, 5, 5]} intensity={0.25} color={BRAND.tealGlow} />

      <Stars
        radius={50}
        depth={50}
        count={2500}
        factor={3}
        saturation={0.15}
        fade
        speed={0.3}
      />

      <Sparkles
        count={50}
        scale={[16, 10, 8]}
        size={1.5}
        speed={0.2}
        color={BRAND.tealBright}
        opacity={0.35}
      />

      <TradingGrid />
      <HologramGlobe />
      <CurrencyFloaters />
      <CandlestickChart3D candles={candles} />
      <AnimatedTrendLine candles={candles} />
    </>
  );
}

function CameraRig() {
  useFrame((state) => {
    const t = state.clock.elapsedTime;
    state.camera.position.z = 7 + Math.sin(t * 0.15) * 0.15;
  });
  return null;
}

export function ForexTradingScene() {
  return (
    <div
      className="fixed inset-0 z-0"
      onMouseMove={(e) => {
        (window as Window & { __forexMouse?: { x: number; y: number } }).__forexMouse = {
          x: (e.clientX / window.innerWidth - 0.5) * 2 * 0.3,
          y: -(e.clientY / window.innerHeight - 0.5) * 2 * 0.2,
        };
      }}
    >
      <Canvas
        camera={{ position: [0, 0.3, 7], fov: 50 }}
        dpr={[1, 1.5]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
        style={{ background: "transparent" }}
      >
        <fog attach="fog" args={[BRAND.black, 5, 28]} />
        <Suspense fallback={null}>
          <SceneContent />
          <CameraRig />
        </Suspense>
      </Canvas>

      <div className="pointer-events-none absolute inset-0">
        <div className="glow-orb animate-aurora absolute -left-32 top-1/4 h-120 w-120 rounded-full bg-primary/25" />
        <div
          className="glow-orb animate-aurora absolute -right-40 bottom-1/4 h-100 w-100 rounded-full bg-accent/15"
          style={{ animationDelay: "-5s" }}
        />
        <div className="absolute inset-0 bg-linear-to-b from-black/20 via-transparent to-black/85" />
        <div className="absolute inset-0 bg-linear-to-r from-black/60 via-transparent to-black/40" />
        <div className="grid-pattern absolute inset-0 opacity-20" />
      </div>
    </div>
  );
}
