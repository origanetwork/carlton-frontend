"use client";

import { motion } from "framer-motion";
import { FiTrendingUp, FiActivity, FiShield } from "react-icons/fi";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { HiArrowRight } from "react-icons/hi";

const services = [
  {
    title: "Forex Mentorship",
    icon: FiTrendingUp,
  },
  {
    title: "Market Analysis",
    icon: FiActivity,
  },
  {
    title: "Risk Management",
    icon: FiShield,
  },
];

export function Services() {
  return (
    <section id="services" className="section-glass relative py-24">
      <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-primary/40 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-8 lg:items-center">
          {/* Left Side */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center text-center lg:items-start lg:text-left"
          >
            <h2 className="font-display text-3xl font-bold leading-tight text-foreground sm:text-4xl md:text-5xl lg:text-6xl">
              Master the Markets <br className="hidden sm:block" />
              <span className="text-gradient-brand">with Our Expertise</span>
            </h2>
            <p className="mt-6 max-w-lg mx-auto lg:mx-0 text-lg leading-relaxed text-muted">
              Gain expert insights in forex trading, risk management, and profitable strategies.
            </p>
            <div className="mt-10">
              <MagneticButton href="/courses" variant="primary" className="px-8 py-3.5 text-base font-semibold">
                Explore Cartlonedu
                <HiArrowRight className="ml-2 h-5 w-5" />
              </MagneticButton>
            </div>
          </motion.div>

          {/* Right Side */}
          <div className="flex flex-col gap-6">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
                className="group relative flex items-center gap-6 overflow-hidden rounded-2xl border border-primary/20 bg-surface-elevated/50 p-6 backdrop-blur-md transition-colors hover:border-primary/40"
              >
                <div className="absolute inset-0 bg-linear-to-r from-primary/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                
                <h3 className="relative z-10 flex-1 font-display text-2xl font-bold text-foreground transition-colors duration-300 group-hover:text-accent whitespace-pre-line">
                  {service.title.replace(" ", "\n")}
                </h3>

                <div className="relative z-10 flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-accent ring-1 ring-primary/30 transition-transform duration-500 group-hover:scale-110">
                  <service.icon className="h-8 w-8" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
