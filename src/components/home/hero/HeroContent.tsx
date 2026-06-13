"use client";

import { motion } from "framer-motion";
import { HiArrowRight, HiPlay } from "react-icons/hi";
import { HERO_STATS } from "@/lib/constants";
import { MagneticButton } from "@/components/ui/MagneticButton";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
};

const item = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export function HeroContent() {
  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="max-w-xl"
    >
      <motion.div variants={item}>
        <span className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-4 py-1.5 text-xs font-medium text-accent">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
          </span>
          Markets Open — Trade Smarter
        </span>
      </motion.div>

      <motion.h1
        variants={item}
        className="mt-6 font-display text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl xl:text-[4.25rem]"
      >
        Master Forex with{" "}
        <span className="text-gradient-brand">Institutional</span> Edge
      </motion.h1>

      <motion.p variants={item} className="mt-5 text-base leading-relaxed text-muted sm:text-lg">
        Carlton Trading Academy — structured courses, live chart analysis, and
        proven strategies on a premium platform built for serious traders.
      </motion.p>

      <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-3">
        <MagneticButton variant="primary" href="#courses" className="px-7 py-3.5">
          Explore Courses
          <HiArrowRight className="h-4 w-4" />
        </MagneticButton>
        <MagneticButton variant="secondary" className="px-7 py-3.5">
          <HiPlay className="h-4 w-4 text-accent" />
          Watch Demo
        </MagneticButton>
      </motion.div>

      <motion.div
        variants={item}
        className="mt-10 flex flex-wrap gap-6 border-t border-primary/20 pt-8"
      >
        {HERO_STATS.map(({ icon: Icon, label }) => (
          <motion.div
            key={label}
            whileHover={{ y: -2 }}
            className="flex items-center gap-2.5"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-primary/30 bg-primary/10 text-accent">
              <Icon className="h-4 w-4" />
            </span>
            <span className="text-sm text-muted">{label}</span>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
}
