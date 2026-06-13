"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { LEARNING_STEPS } from "@/lib/constants";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function LearningPath() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });
  const lineHeight = useTransform(scrollYProgress, [0.1, 0.8], ["0%", "100%"]);

  return (
    <section id="path" className="section-glass relative py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          badge="Learning Path"
          title="Your Journey from Zero to Pro Trader"
          subtitle="Follow our proven 5-stage curriculum designed to build skills progressively — each module unlocking the next level of market mastery."
          titleClassName="lg:text-6xl xl:text-7xl"
        />

        <div ref={containerRef} className="relative mx-auto mt-16 max-w-3xl">
          <div className="absolute left-6 top-0 h-full w-px bg-primary/20 md:left-1/2 md:-translate-x-px">
            <motion.div
              style={{ height: lineHeight }}
              className="w-full bg-linear-to-b from-primary via-accent to-primary/30 shadow-[0_0_12px_rgba(60,184,196,0.4)]"
            />
          </div>

          {LEARNING_STEPS.map((step, i) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] as const }}
              className={`relative mb-12 flex items-start gap-6 md:mb-16 ${
                i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              }`}
            >
              <div className={`hidden flex-1 md:block ${i % 2 === 0 ? "md:text-right md:pr-12" : "md:text-left md:pl-12"}`}>
                <h3 className="font-display text-2xl font-bold text-foreground md:text-3xl">
                  {step.title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-muted">
                  {step.description}
                </p>
              </div>

              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ type: "spring", stiffness: 120, damping: 12, delay: i * 0.1 }}
                className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 border-primary bg-surface-elevated font-display text-lg font-extrabold text-accent shadow-[0_0_20px_rgba(60,184,196,0.3)] transition-all duration-300 hover:scale-110 hover:border-accent hover:shadow-[0_0_25px_rgba(60,184,196,0.5)] cursor-default md:absolute md:left-1/2 md:-translate-x-1/2 md:h-16 md:w-16 md:text-xl"
              >
                {step.step}
              </motion.div>

              <div className="flex-1 md:hidden">
                <h3 className="font-display text-xl font-bold text-foreground">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {step.description}
                </p>
              </div>

              <div className={`hidden flex-1 md:block ${i % 2 === 0 ? "md:order-last" : ""}`} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
