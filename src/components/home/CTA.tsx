"use client";

import { motion } from "framer-motion";
import { HiArrowRight, HiShieldCheck, HiPhone } from "react-icons/hi";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function CTA() {
  return (
    <section id="cta" className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40, rotateX: 10 }}
          whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] as const }}
          className="glass-strong relative overflow-hidden rounded-3xl border border-primary/30 p-8 sm:p-10 md:p-16 text-center"
          style={{ transformPerspective: 1000 }}
        >
          <div className="glow-orb absolute -left-20 -top-20 h-60 w-60 rounded-full bg-primary/25 animate-pulse-glow" />
          <div className="glow-orb absolute -bottom-20 -right-20 h-60 w-60 rounded-full bg-accent/15 animate-pulse-glow" />
          <div className="grid-pattern absolute inset-0 opacity-20" />

          <div className="relative">
            <motion.span
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-4 py-1.5 text-xs font-medium text-accent"
            >
              <HiShieldCheck className="h-4 w-4" />
              14-day money-back guarantee
            </motion.span>

            <h2 className="mt-6 font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl md:text-4xl lg:text-5xl">
              Start Your Forex Mastery{" "}
              <span className="text-gradient-brand">Today</span>
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-base text-muted sm:text-lg">
              Join 48,000+ traders learning with Carlton. Get instant access to
              all courses, live sessions, and our exclusive trading community.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <MagneticButton href="/login" variant="primary" className="px-10 py-4 text-base">
                Get Started
                <HiArrowRight className="h-5 w-5" />
              </MagneticButton>
              <MagneticButton href="tel:+917736622061" variant="secondary" className="px-10 py-4 text-base">
                <HiPhone className="h-5 w-5" />
                Talk to an Advisor
              </MagneticButton>
            </div>

            <p className="mt-6 text-xs text-muted">
              No credit card required · Cancel anytime · Lifetime updates
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
