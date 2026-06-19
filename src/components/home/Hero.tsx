"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { HiArrowDown, HiArrowRight, HiPlay, HiX } from "react-icons/hi";
import { STATS } from "@/lib/constants";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function Hero() {
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  return (
    <section className="relative flex min-h-[115vh] lg:min-h-screen flex-col">
      {/* Background Image */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <motion.div
          animate={{ 
            scale: [1.05, 1.25, 1.05],
            opacity: [0.6, 1, 0.6]
          }}
          transition={{ 
            duration: 12, 
            repeat: Infinity, 
            ease: "easeInOut" 
          }}
          className="absolute inset-0"
        >
          <Image
            src="/hero_bg.png"
            alt="Carlton Trading Academy Background"
            fill
            priority
            className="object-cover object-center opacity-90 mix-blend-screen"
          />
        </motion.div>
        {/* Gradient overlays to blend it into the page */}
        <div className="absolute inset-0 bg-linear-to-b from-background/20 via-background/60 to-background" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(0,0,0,0.8)_100%)]" />
      </div>

      {/* Centered cinematic block */}
      <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-4 pt-36 pb-24 text-center lg:pt-36 lg:pb-12">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-xs font-medium uppercase tracking-[0.3em] text-accent"
        >
          Carlton Trading Academy
        </motion.p>

        <h1 className="mt-6 max-w-4xl font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl md:text-7xl lg:text-8xl">
          <motion.span
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7, ease: [0.22, 1, 0.36, 1] as const }}
            className="block"
          >
            <span className="text-foreground">Master</span>{" "}
            <span className="text-gradient-brand">The</span>{" "}
            <span className="text-foreground">Markets</span>
          </motion.span>
          <motion.span
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.42, duration: 0.7, ease: [0.22, 1, 0.36, 1] as const }}
            className="block mt-2"
          >
            <span className="text-gradient-brand">With</span>{" "}
            <span className="text-foreground">CarltonEdu.</span>
          </motion.span>
        </h1>

        <div className="mt-8 flex flex-col items-center justify-center gap-6 lg:flex-row lg:gap-10">
          {/* Left Button (Watch Demo) - Large Screens */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.9 }}
            className="hidden lg:block shrink-0"
          >
            <MagneticButton 
              variant="secondary" 
              className="px-8 py-3.5 text-base font-semibold"
              onClick={() => setIsVideoOpen(true)}
            >
              <HiPlay className="mr-2 h-5 w-5" />
              Watch Demo
            </MagneticButton>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.75 }}
            className="max-w-lg text-base leading-relaxed text-muted sm:text-lg text-center"
          >
            We provide expert guidance in forex trading, risk management, and market
strategies to help you trade with confidence and consistency.
          </motion.p>

          {/* Right Button (Get Started) - Large Screens */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.9 }}
            className="hidden lg:block shrink-0"
          >
            <MagneticButton href="/login" variant="primary" className="px-8 py-3.5 text-base font-semibold">
              Get Started
              <HiArrowRight className="ml-2 h-5 w-5" />
            </MagneticButton>
          </motion.div>
        </div>

        {/* Mobile Buttons (below paragraph) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-4 lg:hidden"
        >
          <MagneticButton 
            variant="secondary" 
            className="px-8 py-3.5 text-base font-semibold"
            onClick={() => setIsVideoOpen(true)}
          >
            <HiPlay className="mr-2 h-5 w-5" />
            Watch Demo
          </MagneticButton>
          <MagneticButton href="/login" variant="primary" className="px-8 py-3.5 text-base font-semibold">
            Get Started
            <HiArrowRight className="ml-2 h-5 w-5" />
          </MagneticButton>
        </motion.div>

        {/* Inline stats row */ }
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.05 }}
          className="mt-16 grid w-full max-w-6xl grid-cols-2 gap-4 sm:gap-8 border-t border-primary/15 pt-12 md:grid-cols-4"
        >
          {STATS.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="font-display text-4xl font-bold text-accent sm:text-5xl lg:text-6xl">
                <AnimatedCounter
                  value={stat.value}
                  suffix={stat.suffix}
                  decimals={"decimals" in stat ? stat.decimals : 0}
                />
              </p>
              <p className="mt-2 text-sm uppercase tracking-[0.2em] text-muted md:text-base">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Video Modal */}
      <AnimatePresence>
        {isVideoOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
            onClick={() => setIsVideoOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative w-full max-w-5xl overflow-hidden rounded-2xl border border-primary/20 bg-black shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="absolute right-4 top-4 z-10 rounded-full bg-black/50 p-2 text-white/80 backdrop-blur-sm transition-colors hover:bg-black hover:text-white"
                onClick={() => setIsVideoOpen(false)}
              >
                <HiX className="h-6 w-6" />
              </button>
              <div className="relative aspect-video w-full">
                <iframe
                  width="100%"
                  height="100%"
                  src="https://www.youtube.com/embed/A5_wAwLjf9A?autoplay=1"
                  title="Carlton Trading Academy Demo"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="absolute inset-0 border-0"
                ></iframe>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
