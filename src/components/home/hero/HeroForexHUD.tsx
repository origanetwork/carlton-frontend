"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useForexPair } from "@/context/ForexPairContext";
import { FOREX_PAIRS_3D } from "@/components/background/forex/useForexChartData";
import { cn } from "@/lib/utils";

const OHLC = [
  { label: "Open", values: ["1.0832", "1.2620", "2,338.20"] },
  { label: "High", values: ["1.0861", "1.2650", "2,345.80"] },
  { label: "Low", values: ["1.0820", "1.2605", "2,335.10"] },
  { label: "Spread", values: ["0.8", "1.2", "2.5"] },
];

export function HeroForexHUD() {
  const { pairIndex, setPairIndex } = useForexPair();
  const active = FOREX_PAIRS_3D[pairIndex];

  return (
    <motion.div
      initial={{ opacity: 0, x: 40, rotateY: -8 }}
      animate={{ opacity: 1, x: 0, rotateY: 0 }}
      transition={{ duration: 0.8, delay: 0.6, ease: [0.22, 1, 0.36, 1] as const }}
      className="perspective-1000 w-full max-w-md lg:max-w-lg"
      style={{ transformPerspective: 1200 }}
    >
      <div className="glass-strong overflow-hidden rounded-2xl shadow-[0_30px_80px_rgba(0,0,0,0.6)]">
        {/* Pair tabs */}
        <div className="flex border-b border-primary/20 bg-black/40">
          {FOREX_PAIRS_3D.map((pair, i) => (
            <button
              key={pair.id}
              type="button"
              onClick={() => setPairIndex(i)}
              className={cn(
                "relative flex-1 px-3 py-3 text-xs font-medium transition-colors sm:px-4 sm:text-sm",
                pairIndex === i
                  ? "text-accent"
                  : "text-muted hover:text-foreground",
              )}
            >
              {pair.label}
              {pairIndex === i && (
                <motion.div
                  layoutId="pair-tab"
                  className="absolute inset-x-2 bottom-0 h-0.5 bg-accent shadow-[0_0_8px_rgba(60,184,196,0.6)]"
                />
              )}
            </button>
          ))}
        </div>

        {/* Price row */}
        <div className="px-5 py-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
            >
              <div className="flex items-end justify-between">
                <div>
                  <p className="text-xs text-muted">{active.label}</p>
                  <p className="font-mono text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                    {active.price}
                  </p>
                </div>
                <span
                  className={cn(
                    "rounded-full px-3 py-1 text-sm font-mono font-medium",
                    active.change.startsWith("+")
                      ? "bg-accent/15 text-accent"
                      : "bg-red-400/15 text-red-400",
                  )}
                >
                  {active.change}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Mini sparkline SVG */}
          <div className="mt-4 h-16">
            <svg viewBox="0 0 300 60" className="h-full w-full" preserveAspectRatio="none">
              <motion.path
                key={`line-${pairIndex}`}
                d="M0,50 Q40,45 80,35 T160,20 T240,10 T300,5"
                fill="none"
                stroke="url(#hudGrad)"
                strokeWidth="2"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.2, ease: "easeInOut" }}
              />
              <defs>
                <linearGradient id="hudGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#205f66" stopOpacity="0.3" />
                  <stop offset="100%" stopColor="#3cb8c4" stopOpacity="1" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          {/* OHLC grid */}
          <div className="mt-4 grid grid-cols-4 gap-3 border-t border-primary/15 pt-4">
            {OHLC.map((row) => (
              <div key={row.label}>
                <p className="text-[10px] uppercase tracking-wider text-muted">
                  {row.label}
                </p>
                <AnimatePresence mode="wait">
                  <motion.p
                    key={`${row.label}-${pairIndex}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="font-mono text-sm text-accent-light"
                  >
                    {row.values[pairIndex]}
                  </motion.p>
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>

        {/* Session bar */}
        <div className="flex items-center justify-between border-t border-primary/15 bg-primary/5 px-5 py-2.5">
          <span className="text-[10px] uppercase tracking-widest text-muted">
            Session · London Open
          </span>
          <span className="flex items-center gap-1.5 text-[10px] font-medium text-accent">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
            Live Analysis
          </span>
        </div>
      </div>
    </motion.div>
  );
}
