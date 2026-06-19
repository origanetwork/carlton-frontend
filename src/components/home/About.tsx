"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { HiArrowRight } from "react-icons/hi";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function About() {
  return (
    <section id="about" className="relative py-24 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
          {/* Left Side Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="text-center lg:text-left"
          >
            <h2 className="font-display text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-5xl leading-tight">
              Your Trusted Partner in{" "}
              <span className="text-gradient-brand">Forex Education & Trading</span>
            </h2>
          </motion.div>

          {/* Right Side Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            className="flex flex-col items-center text-center lg:items-start lg:text-left lg:pl-10 lg:border-l lg:border-primary/20"
          >
            <p className="text-lg leading-relaxed text-muted sm:text-xl">
              At CarltonEDU, we provide expert training in forex trading, market
              analysis, and risk management, helping traders build profitable
              strategies with confidence.
            </p>
            <div className="mt-8">
              <Link href="/about" className="inline-block">
                <MagneticButton variant="primary" className="px-8 py-3.5 text-sm uppercase tracking-widest font-bold">
                  ABOUT CARTLONEDU
                  <HiArrowRight className="h-4 w-4 ml-2" />
                </MagneticButton>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="pointer-events-none absolute left-0 top-1/2 -translate-x-1/2 -translate-y-1/2 h-96 w-96 rounded-full bg-primary/10 blur-[100px]" />
      <div className="pointer-events-none absolute bottom-0 right-0 translate-x-1/3 translate-y-1/3 h-96 w-96 rounded-full bg-accent/10 blur-[100px]" />
    </section>
  );
}
