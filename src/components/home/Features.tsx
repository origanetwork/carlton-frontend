"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";
import { FEATURES } from "@/lib/constants";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

function FeatureCard({
  feature,
  index,
}: {
  feature: (typeof FEATURES)[number];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [10, -10]), {
    stiffness: 250,
    damping: 30,
  });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-10, 10]), {
    stiffness: 250,
    damping: 30,
  });

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 40, rotateX: 20 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] as const }}
      onMouseMove={(e) => {
        if (!ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        x.set((e.clientX - rect.left) / rect.width - 0.5);
        y.set((e.clientY - rect.top) / rect.height - 0.5);
      }}
      onMouseLeave={() => { x.set(0); y.set(0); }}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      className="group relative h-full w-full overflow-hidden rounded-2xl border border-primary/20 bg-surface-elevated/50 p-6 sm:p-8 backdrop-blur-md transition-colors hover:border-primary/40"
    >
      <div className="absolute inset-0 bg-linear-to-b from-primary/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      
      <div className="relative z-10 flex flex-col items-center text-center sm:items-start sm:text-left">
        <motion.div
          whileHover={{ rotateY: 180 }}
          transition={{ duration: 0.6 }}
          className="mb-6 flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-accent ring-1 ring-primary/30"
          style={{ transformStyle: "preserve-3d" }}
        >
          <feature.icon className="h-7 w-7" />
        </motion.div>
        <h3 className="font-display text-xl font-bold text-foreground transition-colors duration-300 group-hover:text-accent">
          {feature.title}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-muted transition-colors duration-300 group-hover:text-foreground/80">
          {feature.description}
        </p>
      </div>
    </motion.article>
  );
}

export function Features() {
  return (
    <section id="features" className="section-glass relative py-24 lg:py-32">
      <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-primary/40 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Why Carlton"
          title="Everything You Need to Trade Like a Pro"
          subtitle="A complete ecosystem of education, analysis, and community — designed to accelerate your forex journey from beginner to institutional-level trader."
        />
      </div>

      <div className="mt-16 relative w-full overflow-hidden py-4">
        {/* Edge Gradients */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 sm:w-32 bg-linear-to-r from-background to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 sm:w-32 bg-linear-to-l from-background to-transparent" />
        
        {/* Auto Carousel Track */}
        <div className="flex w-max animate-marquee items-stretch hover:[animation-play-state:paused] [animation-duration:40s]">
          {[...FEATURES, ...FEATURES].map((feature, i) => (
            <div key={`${feature.title}-${i}`} className="mr-6 w-70 shrink-0 sm:w-95">
              <FeatureCard feature={feature} index={i} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
