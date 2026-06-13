"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiChevronLeft, HiChevronRight } from "react-icons/hi";
import { TbQuote } from "react-icons/tb";
import { TESTIMONIALS } from "@/lib/constants";
import { GlowCard } from "@/components/ui/GlowCard";
import { cn } from "@/lib/utils";

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => setCurrentIndex((p) => (p + 1) % TESTIMONIALS.length);
  const prev = () =>
    setCurrentIndex((p) => (p - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);

  useEffect(() => {
    const timer = setInterval(() => {
      next();
    }, 6000);
    return () => clearInterval(timer);
  }, [currentIndex]);

  const items = [
    TESTIMONIALS[currentIndex],
    TESTIMONIALS[(currentIndex + 1) % TESTIMONIALS.length],
  ];

  return (
    <section id="reviews" className="relative py-24">
      <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-primary/40 to-transparent" />
      <div className="glow-orb absolute right-0 top-1/3 h-64 w-64 rounded-full bg-primary/15 animate-pulse-glow" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center">
          <h2 className="font-display text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            Trusted by Aspiring Traders
          </h2>
          <p className="mt-4 text-lg text-muted">
            Hear From Our Students: Real Stories, Real Success
          </p>
        </div>

        <div className="mt-16 overflow-hidden">
          <div className="flex w-full gap-8">
            <AnimatePresence mode="popLayout">
              {items.map((testimonial, idx) => (
                <motion.div
                  layout
                  key={`${currentIndex}-${testimonial.name}-${idx}`}
                  initial={{ opacity: 0, scale: 0.95, x: idx === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, scale: 1, x: 0 }}
                  viewport={{ once: true }}
                  exit={{ opacity: 0, scale: 0.95, x: idx === 0 ? 50 : -50 }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                  className={cn(
                    "w-full shrink-0",
                    idx === 1
                      ? "hidden md:block md:w-[calc(50%-1rem)]"
                      : "md:w-[calc(50%-1rem)]"
                  )}
                >
                  <GlowCard className="flex h-full flex-col justify-between p-8" glowColor="accent">
                    <div>
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-4">
                          <motion.div
                            whileHover={{ scale: 1.1, rotateY: 180 }}
                            transition={{ duration: 0.5 }}
                            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-primary/40 to-accent/20 font-display text-sm font-bold text-accent"
                          >
                            {testimonial.avatar}
                          </motion.div>
                          <div>
                            <p className="text-base font-bold text-foreground">
                              {testimonial.name}
                            </p>
                            <p className="text-sm text-muted">{testimonial.role}</p>
                          </div>
                        </div>
                        <TbQuote className="h-12 w-12 shrink-0 text-primary/20" />
                      </div>

                      <blockquote className="mt-8 text-base leading-relaxed text-foreground/80">
                        &ldquo;{testimonial.quote}&rdquo;
                      </blockquote>
                    </div>
                  </GlowCard>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>

        {/* Controls */}
        <div className="mt-10 flex justify-center">
          <div className="flex gap-2">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                suppressHydrationWarning
                onClick={() => setCurrentIndex(i)}
                className={cn(
                  "h-2 rounded-full transition-all duration-300",
                  i === currentIndex ? "w-6 bg-primary" : "w-2 bg-primary/20 hover:bg-primary/50"
                )}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
