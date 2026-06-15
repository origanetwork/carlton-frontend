"use client";

import { motion } from "framer-motion";
import { HiArrowRight, HiClock, HiAcademicCap, HiOutlineDocumentText } from "react-icons/hi";
import { FiCheck, FiPlayCircle, FiBarChart2, FiShield } from "react-icons/fi";
import { HomeShell } from "@/components/layout/HomeShell";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { useLeadModal } from "@/context/LeadModalContext";
import { MagneticButton } from "@/components/ui/MagneticButton";

const MODULES = [
  {
    title: "Module 1: Forex Market Fundamentals",
    description: "Understand the core mechanics of currency markets, pips, leverage, and how to set up your trading environment.",
    icon: <HiAcademicCap className="h-6 w-6 text-primary" />,
    lessons: ["Introduction to Forex", "Currency Pairs & Market Hours", "Understanding Pips, Lots & Leverage", "Broker Setup & Platform Navigation"],
  },
  {
    title: "Module 2: Technical Analysis Mastery",
    description: "Learn to read price action, identify trends, and use institutional chart patterns to predict market movements.",
    icon: <FiBarChart2 className="h-6 w-6 text-primary" />,
    lessons: ["Candlestick Anatomy & Patterns", "Support, Resistance & Trendlines", "Supply & Demand Zones", "Fibonacci Retracements & Extensions"],
  },
  {
    title: "Module 3: Institutional Strategies",
    description: "Discover the exact entry and exit strategies used by professional traders to secure consistent profits.",
    icon: <FiPlayCircle className="h-6 w-6 text-primary" />,
    lessons: ["Smart Money Concepts (SMC)", "Liquidity Grabs & Inducements", "Order Blocks & Fair Value Gaps", "Creating a Trading Plan"],
  },
  {
    title: "Module 4: Risk Management & Psychology",
    description: "Protect your capital and develop the iron discipline required to survive and thrive in the long term.",
    icon: <FiShield className="h-6 w-6 text-primary" />,
    lessons: ["The 1% Risk Rule & Position Sizing", "Managing Drawdowns", "Overcoming Trading Anxiety & FOMO", "Building a Winning Mindset"],
  },
];

export default function CourseDetails() {
  const { openLeadModal } = useLeadModal();

  return (
    <HomeShell>
      <Navbar />
      <main className="pt-24 lg:pt-32 pb-24">
        {/* Hero Section */}
        <section className="relative px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="glow-orb absolute left-0 top-0 h-96 w-96 rounded-full bg-primary/10 animate-pulse-glow" />
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="flex flex-col items-center text-center lg:items-start lg:text-left"
            >
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground leading-tight">
                The Complete <br className="hidden sm:block" />
                <span className="text-gradient-brand">Forex Trading</span> <br className="hidden sm:block" />
                Masterclass
              </h1>
              <p className="mt-6 text-lg text-muted max-w-xl mx-auto lg:mx-0 leading-relaxed">
                Go from beginner to consistently profitable trader. Get lifetime access to our step-by-step curriculum, institutional strategies, and 24/7 private community support.
              </p>

              <div className="mt-8 flex flex-wrap justify-center lg:justify-start gap-4">
                <MagneticButton onClick={openLeadModal} variant="primary" className="px-8 py-4 text-base">
                  Enroll Now
                  <HiArrowRight className="h-5 w-5 ml-2" />
                </MagneticButton>
              </div>

              <div className="mt-10 w-full grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-primary/10 text-center lg:text-left">
                <div className="flex flex-col items-center lg:items-start">
                  <div className="flex items-center gap-2 text-accent mb-1 justify-center lg:justify-start">
                    <HiClock className="h-5 w-5" />
                    <span className="font-semibold text-sm">Duration</span>
                  </div>
                  <p className="text-muted text-sm">Self-paced + Live</p>
                </div>
                <div className="flex flex-col items-center lg:items-start">
                  <div className="flex items-center gap-2 text-accent mb-1 justify-center lg:justify-start">
                    <HiAcademicCap className="h-5 w-5" />
                    <span className="font-semibold text-sm">Level</span>
                  </div>
                  <p className="text-muted text-sm">Beginner to Advanced</p>
                </div>
                <div className="flex flex-col items-center lg:items-start">
                  <div className="flex items-center gap-2 text-accent mb-1 justify-center lg:justify-start">
                    <HiOutlineDocumentText className="h-5 w-5" />
                    <span className="font-semibold text-sm">Certificate</span>
                  </div>
                  <p className="text-muted text-sm">Included upon finish</p>
                </div>
              </div>
            </motion.div>

            {/* Video/Image Placeholder */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative w-full aspect-video rounded-3xl overflow-hidden border border-primary/20 bg-surface-elevated/80 shadow-2xl shadow-primary/10 group flex items-center justify-center"
            >
              <div className="absolute inset-0 bg-[url('/assets/connect.png')] bg-cover bg-center opacity-40 mix-blend-overlay transition-transform duration-700 group-hover:scale-105" />
              <button 
                onClick={openLeadModal}
                className="relative z-10 flex h-20 w-20 items-center justify-center rounded-full bg-primary/90 text-black shadow-[0_0_40px_rgba(60,184,196,0.6)] transition-transform hover:scale-110 backdrop-blur-md"
              >
                <FiPlayCircle className="h-10 w-10 ml-1" />
              </button>
            </motion.div>
          </div>
        </section>

        {/* Curriculum Section */}
        <section className="mt-20 sm:mt-32 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto relative z-10">
          <div className="text-center mb-10 sm:mb-16">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
              Course <span className="text-gradient-brand">Curriculum</span>
            </h2>
            <p className="mt-4 text-muted text-lg">
              A structured, step-by-step path designed to eliminate the guesswork.
            </p>
          </div>

          <div className="space-y-6">
            {MODULES.map((mod, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: idx * 0.1 }}
                className="rounded-2xl border border-primary/10 bg-surface-elevated/30 p-5 sm:p-6 md:p-8 backdrop-blur-sm transition-colors hover:border-primary/30 hover:bg-surface-elevated/50"
              >
                <div className="flex flex-col sm:flex-row items-start gap-4 md:gap-6">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 border border-primary/20">
                    {mod.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-foreground">{mod.title}</h3>
                    <p className="mt-2 text-muted leading-relaxed">{mod.description}</p>
                    <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {mod.lessons.map((lesson, lIdx) => (
                        <li key={lIdx} className="flex items-start gap-2 text-sm text-foreground/80">
                          <FiCheck className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                          {lesson}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="mt-20 sm:mt-32 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="rounded-3xl border border-primary/30 bg-linear-to-br from-surface-elevated to-black p-8 sm:p-10 md:p-16 text-center shadow-2xl relative overflow-hidden"
          >
            <div className="glow-orb absolute top-0 left-1/2 -translate-x-1/2 h-full w-full max-w-lg rounded-full bg-primary/10 animate-pulse-glow" />
            <h2 className="relative z-10 font-display text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-6">
              Ready to Transform Your Trading?
            </h2>
            <p className="relative z-10 text-muted text-lg max-w-xl mx-auto mb-10">
              Join hundreds of successful students inside our private community. Start your journey towards financial independence today.
            </p>
            <MagneticButton onClick={openLeadModal} variant="primary" className="relative z-10 px-10 py-4 text-lg">
              Start Learning Now
              <HiArrowRight className="h-5 w-5 ml-2" />
            </MagneticButton>
          </motion.div>
        </section>
      </main>
      <Footer />
    </HomeShell>
  );
}
