"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlowCard } from "@/components/ui/GlowCard";

const MENTORS = [
  {
    name: "Midhun Manohar",
    role: "Systems Trader & AI Engineer",
    experience: "6+ Years Exp",
    image: "/assets/midun.webp",
    bio: "A BTech graduate in AI & Machine Learning. Creator of the SVC strategy, an advanced trading framework developed through extensive backtesting and validated real-world performance.",
  },
  {
    name: "Ilyas",
    role: "Price Action Specialist",
    experience: "5+ Years Exp",
    image: "/assets/ilyas.webp",
    bio: "Specializes in pure price action trading with a primary focus on Gold (XAU/USD). Focuses on discipline, clarity, and sustainable account growth.",
  },
  {
    name: "Ameer Lal",
    role: "Crypto & Forex Specialist",
    experience: "4+ Years Exp",
    image: "/assets/ameerlal.webp",
    bio: "Specializes in Gold, Currency Pairs, and Bitcoin trading. Equips traders with data-driven approaches to navigate volatile markets and capitalize on high-probability opportunities.",
  },
  {
    name: "Haris",
    role: "Technical Analyst & Risk Manager",
    experience: "4+ Years Exp",
    image: "/assets/haris.webp",
    bio: "Excels in technical market analysis, trend forecasting, and disciplined risk management. Leverages multi-timeframe charting and complex pattern recognition to optimize trade strategies.",
  },
  {
    name: "Shamil",
    role: "Trading Systems Developer",
    experience: "4+ Years Exp",
    image: "/assets/shamil.webp",
    bio: "Brings a strong foundation in both technical and fundamental analysis. Specializes in developing advanced, custom-tailored trading systems to meet diverse market needs.",
  },
] as const;

function MentorCard({
  mentor,
  i,
}: {
  mentor: (typeof MENTORS)[number];
  i: number;
}) {
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"],
  });

  // Scroll-linked model avatar movement (parallax effect)
  const y = useTransform(scrollYProgress, [0, 1], [15, -15]);

  return (
    <div
      ref={cardRef}
      className="w-full sm:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.5rem)] max-w-sm h-110 group select-none"
      style={{ perspective: "1000px" }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <motion.div
        animate={{ rotateY: isHovered ? 180 : 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full h-full cursor-pointer"
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Front Side */}
        <div
          className="absolute inset-0 w-full h-full"
          style={{ backfaceVisibility: "hidden" }}
        >
          <GlowCard
            className="w-full h-full flex flex-col items-center text-center p-6 sm:p-8 justify-between"
            glowColor="accent"
            delay={i * 0.1}
          >
            <div className="flex flex-col items-center h-full justify-between">
              {/* Pop-out Avatar Effect */}
              <div className="relative h-32 w-28 flex items-end justify-center">
                {/* Background Circle */}
                <div className="absolute bottom-0 h-24 w-24 rounded-full bg-linear-to-b from-primary/20 to-accent/5 border-2 border-primary/30 group-hover:border-accent/80 transition-all duration-300 group-hover:shadow-[0_0_25px_rgba(60,184,196,0.3)]" />
                
                {/* Taller Image Container (bottom rounded, top open) */}
                <div className="relative h-28 w-24 overflow-hidden rounded-b-full bg-transparent">
                  <motion.div 
                    style={{ y }}
                    className="absolute -inset-y-4 inset-x-0 transition-transform duration-500 group-hover:scale-115"
                  >
                    <Image
                      src={mentor.image}
                      alt={mentor.name}
                      fill
                      priority
                      className="object-cover object-top lg:group-hover:-translate-y-2"
                    />
                  </motion.div>
                </div>
              </div>

              {/* Info details */}
              <div className="flex flex-col items-center mt-4 flex-1 justify-center">
                {/* Experience Badge */}
                <span className="inline-block rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-semibold text-accent">
                  {mentor.experience}
                </span>

                {/* Name & Role */}
                <h3 className="mt-4 font-display text-xl font-bold text-foreground">
                  {mentor.name}
                </h3>
                <p className="mt-1 text-xs font-semibold uppercase tracking-widest text-muted/60">
                  {mentor.role}
                </p>

                {/* Styled separator */}
                <div className="my-3 h-px w-12 bg-linear-to-r from-transparent via-primary/40 to-transparent" />

                {/* Biography */}
                <p className="text-xs leading-relaxed text-muted max-w-xs line-clamp-3">
                  {mentor.bio}
                </p>
              </div>
            </div>
          </GlowCard>
        </div>

        {/* Back Side - Shows Full Image */}
        <div
          className="absolute inset-0 w-full h-full"
          style={{
            backfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
          }}
        >
          <GlowCard
            className="w-full h-full p-0 overflow-hidden relative border border-accent/20"
            glowColor="primary"
          >
            <div className="absolute inset-0 h-full w-full">
              <Image
                src={mentor.image}
                alt={`${mentor.name} Full Profile`}
                fill
                priority
                className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />
              {/* Cinematic bottom gradient overlay to keep text readable */}
              <div className="absolute inset-0 bg-linear-to-t from-black via-black/45 to-transparent" />
              
              {/* Backside content overlay */}
              <div className="absolute bottom-0 inset-x-0 p-6 sm:p-8 text-center flex flex-col items-center">
                <span className="inline-block rounded-full border border-accent/40 bg-accent/15 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-accent mb-3">
                  Elite Faculty
                </span>
                <h3 className="font-display text-2xl font-bold text-foreground drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
                  {mentor.name}
                </h3>
                <p className="mt-1 text-sm font-semibold uppercase tracking-widest text-accent drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]">
                  {mentor.role}
                </p>
                <div className="my-3 h-px w-16 bg-linear-to-r from-transparent via-accent/40 to-transparent" />
                <p className="text-xs text-muted/90 tracking-wide uppercase">
                  {mentor.experience} • Certified Academy Mentor
                </p>
              </div>
            </div>
          </GlowCard>
        </div>
      </motion.div>
    </div>
  );
}

export function Mentors() {
  return (
    <section id="mentors" className="relative py-24 overflow-hidden">
      {/* Background ambient glows */}
      <div className="glow-orb absolute -left-32 top-1/3 h-80 w-80 rounded-full bg-primary/10 blur-[100px] animate-pulse-glow" />
      <div className="glow-orb absolute -right-32 bottom-1/3 h-80 w-80 rounded-full bg-accent/5 blur-[100px] animate-pulse-glow" style={{ animationDelay: "-3s" }} />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Faculty"
          title="Meet Our Expert Mentors"
          subtitle="Learn from active professional traders who combine years of market experience, technical discipline, and quantitative strategies."
        />

        <div className="mt-16 flex flex-wrap justify-center gap-8">
          {MENTORS.map((mentor, i) => (
            <MentorCard key={mentor.name} mentor={mentor} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
