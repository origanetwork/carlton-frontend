"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { FiCheck } from "react-icons/fi";
import { HiArrowRight } from "react-icons/hi";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useLeadModal } from "@/context/LeadModalContext";

const features = [
  "Complete Forex Trading Course",
  "Forex Market Basics & Pips Concept",
  "Technical Analysis & Chart Reading",
  "Risk Management & Capital Protection",
  "Proven Trading Strategies & Entry-Exit Planning",
  "Trading Psychology & Discipline",
  "24/7 Community Support",
  "Certificate of Completion",
];

export function Courses() {
  const { openLeadModal } = useLeadModal();
  return (
    <section id="courses" className="relative py-24">
      <div className="glow-orb absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/15 animate-pulse-glow" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Curriculum"
          title="Master Forex Trading"
          subtitle="Our comprehensive program covers everything you need to become a consistently profitable trader."
        />

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mt-16 mx-auto max-w-7xl rounded-3xl border border-primary/20 bg-surface-elevated/50 p-6 sm:p-8 lg:p-10 backdrop-blur-md relative overflow-hidden group"
        >
          {/* Glass reflections */}
          <div className="absolute inset-0 bg-linear-to-b from-primary/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

          <div className="relative z-10 grid gap-8 lg:grid-cols-3 lg:items-stretch">
            {/* Left side info */}
            <div className="flex flex-col items-start justify-center">
              <span className="inline-block rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium text-accent">
                Premium Program
              </span>
              <h3 className="mt-6 font-display text-3xl font-bold text-foreground xl:text-4xl">
                The Complete <br className="hidden sm:block" />
                <span className="text-gradient-brand">Forex Trading</span> <br className="hidden sm:block" />
                Masterclass
              </h3>
              <p className="mt-4 text-muted leading-relaxed text-sm xl:text-base">
                Join our elite mentorship program and gain access to proven institutional trading strategies, risk management frameworks, and continuous community support.
              </p>

              <div className="mt-8 flex w-full flex-col sm:flex-row sm:w-auto gap-4">
                <MagneticButton onClick={openLeadModal} variant="primary" className="w-full justify-center px-8 py-3.5 font-bold tracking-wide sm:w-auto">
                  Enroll Now
                  <HiArrowRight className="ml-2 h-5 w-5" />
                </MagneticButton>
                <MagneticButton href="/forex-trading" variant="secondary" className="w-full justify-center px-8 py-3.5 font-bold tracking-wide sm:w-auto">
                  View Details
                </MagneticButton>
              </div>
            </div>

            {/* Center side features */}
            <div className="rounded-2xl bg-black/40 p-6 lg:p-8 border border-white/5 flex flex-col justify-center">
              <ul className="grid gap-4">
                {features.map((feature, idx) => (
                  <motion.li
                    key={idx}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.05 * idx, duration: 0.4 }}
                    className="flex items-start gap-3"
                  >
                    <FiCheck className="mt-1 h-5 w-5 shrink-0 text-[#00E676]" />
                    <span className="text-sm xl:text-base text-foreground/90 font-medium leading-relaxed">
                      {feature}
                    </span>
                  </motion.li>
                ))}
              </ul>
            </div>

            {/* Right side image */}
            <div className="relative w-full h-64 lg:h-auto min-h-75 rounded-2xl overflow-hidden border border-primary/20 shadow-lg shadow-primary/5">
              <Image 
                src="/assets/connect.png" 
                alt="Connect with traders" 
                fill 
                className="object-cover"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
