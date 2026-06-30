"use client";

import { HomeShell } from "@/components/layout/HomeShell";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { motion } from "framer-motion";
import { HiArrowLeft, HiArrowRight, HiCheck, HiOutlinePlay } from "react-icons/hi";
import { FaBookOpen, FaChartLine, FaCrown, FaRegClock, FaGraduationCap, FaChalkboardTeacher } from "react-icons/fa";
import Link from "next/link";
import { useParams } from "next/navigation";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { useLeadModal } from "@/context/LeadModalContext";
import { AnimatedScene } from "@/components/background/AnimatedScene";

const COURSES_DATA = {
  "beginner": {
    title: "Beginner Trader",
    level: "Beginner",
    icon: FaBookOpen,
    description: "Start your forex journey here. Learn the absolute basics, understand market mechanics, and build a strong foundation before risking capital.",
    longDescription: "The Beginner Trader program is designed for individuals who have zero or minimal knowledge of the financial markets. We cut through the noise and teach you exactly what you need to know to safely navigate the forex market. From understanding currency pairs and calculating pips, to executing your first trade on MT5.",
    duration: "4 Weeks",
    lessons: "12 Modules",
    color: "text-blue-400",
    bgLight: "bg-blue-400/10",
    border: "border-blue-400/20",
    modules: [
      { title: "Introduction to Forex Trading", desc: "What is Forex, who trades it, and why it's the largest market in the world." },
      { title: "Understanding Currency Pairs & Pips", desc: "Learn how to read quotes, calculate pip values, and understand spread." },
      { title: "Setting Up Your Trading Platform", desc: "A complete walkthrough of MT4/MT5 and TradingView." },
      { title: "Basic Market Analysis", desc: "The difference between Fundamental and Technical analysis." },
      { title: "Introduction to Risk Management", desc: "How to protect your capital and calculate proper lot sizes." }
    ],
    features: ["Lifetime Community Access", "Weekly Q&A Sessions", "Beginner Resource Vault", "Certificate of Completion"],
    target: "Complete beginners looking for a safe, structured, and fluff-free starting point in trading."
  },
  "intermediate": {
    title: "Pro Price Action",
    level: "Intermediate",
    icon: FaChartLine,
    description: "Elevate your trading skills. Dive deep into technical analysis, price action, and proven strategies to start generating consistent profits.",
    longDescription: "If you know the basics but struggle with consistency, the Pro Price Action program is for you. We move beyond simple indicators and teach you how to read raw price action. You'll learn how to identify high-probability zones, manage trades like a professional, and build a personalized trading plan.",
    duration: "6 Weeks",
    lessons: "18 Modules",
    color: "text-accent",
    bgLight: "bg-accent/10",
    border: "border-accent/20",
    modules: [
      { title: "Advanced Candlestick Psychology", desc: "Understanding the story behind the wicks and bodies." },
      { title: "Support, Resistance & Supply/Demand", desc: "How to draw and trade from key institutional zones." },
      { title: "Market Structure & Trend Analysis", desc: "Identifying true market direction and avoiding false breakouts." },
      { title: "Developing a Trading Plan", desc: "Creating a rule-based system for entries, exits, and management." },
      { title: "Position Sizing & Capital Preservation", desc: "Advanced risk math to ensure long-term survival." }
    ],
    features: ["Daily Market Markups", "Live Trading Sessions", "Trade Journal Template", "1-on-1 Portfolio Review"],
    target: "Traders who understand the basics but lack a profitable edge and struggle with consistency."
  },
  "advanced": {
    title: "Institutional Mastery",
    level: "Advanced",
    icon: FaCrown,
    description: "Master institutional trading concepts, advanced risk management, and psychology to trade like a bank and pass prop firm challenges.",
    longDescription: "The ultimate program for serious traders. We expose how the market makers manipulate retail traders and teach you Smart Money Concepts (SMC). You'll learn how to identify liquidity pools, trade from order blocks, and develop the bulletproof psychology needed to manage funded accounts.",
    duration: "8 Weeks",
    lessons: "24 Modules",
    color: "text-purple-400",
    bgLight: "bg-purple-400/10",
    border: "border-purple-400/20",
    modules: [
      { title: "Smart Money Concepts (SMC)", desc: "Understanding how algorithms and institutions deliver price." },
      { title: "Liquidity Engineering", desc: "Identifying buy-side and sell-side liquidity pools." },
      { title: "Institutional Order Flow", desc: "Trading from Order Blocks, Fair Value Gaps (FVGs), and Breakers." },
      { title: "Advanced Multi-Timeframe Analysis", desc: "Fusing the HTF narrative with LTF execution." },
      { title: "Prop Firm Passing Strategy", desc: "Specific risk management rules to pass and keep funded accounts." }
    ],
    features: ["Prop Firm Passing Blueprint", "VIP Discord Access", "Institutional Indicator Suite", "Direct Mentorship"],
    target: "Experienced traders aiming for institutional-level understanding and those looking to get funded."
  }
};

export default function CourseDetailPage() {
  const params = useParams();
  const { openLeadModal } = useLeadModal();

  // Guard against missing params during initial hydration
  if (!params || !params.slug) return null;

  const slug = params.slug as keyof typeof COURSES_DATA;
  const course = COURSES_DATA[slug];

  if (!course) {
    return (
      <HomeShell>
        <Navbar />
        <main className="pt-32 pb-24 min-h-[60vh] flex flex-col items-center justify-center text-center">
          <h1 className="text-4xl font-bold mb-4">This course is not enrolled</h1>
          <p className="text-muted mb-8">You need to be enrolled in this program to view its details.</p>
          <Link href="/courses">
            <MagneticButton variant="secondary" className="px-6 py-3">
              <HiArrowLeft className="mr-2" /> Back to Courses
            </MagneticButton>
          </Link>
        </main>
        <Footer />
      </HomeShell>
    );
  }

  return (
    <HomeShell>
      <Navbar />
      <main className="min-h-screen bg-background pb-24 relative">
        <AnimatedScene />
        {/* Dynamic Hero Section */}
        <section className="relative pt-32 lg:pt-40 pb-16 lg:pb-24 overflow-hidden border-b border-primary/10">
          <div className={`absolute inset-0 bg-linear-to-b from-${course.bgLight.split('/')[0]}/5 to-background pointer-events-none`} />
          <div className="absolute top-0 right-0 w-200 h-200 bg-primary/5 rounded-full blur-[150px] pointer-events-none translate-x-1/3 -translate-y-1/3" />

          <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
            <Link href="/courses" className="inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-foreground transition-colors mb-8 group">
              <div className="h-8 w-8 rounded-full bg-surface-elevated/50 border border-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                <HiArrowLeft className="h-4 w-4" />
              </div>
              Back to Programs
            </Link>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="lg:col-span-7"
              >
                <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full ${course.bgLight} border ${course.border} mb-6 shadow-sm`}>
                  <course.icon className={`h-4 w-4 ${course.color}`} />
                  <span className={`text-sm font-bold uppercase tracking-wider ${course.color}`}>{course.level} Track</span>
                </div>

                <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-foreground mb-6 leading-[1.1]">
                  {course.title}
                </h1>

                <p className="text-xl text-muted leading-relaxed mb-8 max-w-2xl">
                  {course.description}
                </p>

                <div className="flex flex-wrap items-center gap-6 mb-10">
                  <div className="flex items-center gap-3">
                    <div className="h-12 w-12 rounded-xl bg-surface-elevated flex items-center justify-center border border-primary/10">
                      <FaRegClock className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted">Duration</p>
                      <p className="font-bold text-foreground">{course.duration}</p>
                    </div>
                  </div>
                  <div className="w-px h-10 bg-primary/20 hidden sm:block"></div>
                  <div className="flex items-center gap-3">
                    <div className="h-12 w-12 rounded-xl bg-surface-elevated flex items-center justify-center border border-primary/10">
                      <HiOutlinePlay className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted">Content</p>
                      <p className="font-bold text-foreground">{course.lessons}</p>
                    </div>
                  </div>
                  <div className="w-px h-10 bg-primary/20 hidden sm:block"></div>
                  <div className="flex items-center gap-3">
                    <div className="h-12 w-12 rounded-xl bg-surface-elevated flex items-center justify-center border border-primary/10">
                      <FaGraduationCap className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted">Certificate</p>
                      <p className="font-bold text-foreground">Included</p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <button
                    onClick={openLeadModal}
                    className="group relative flex items-center justify-center gap-2 rounded-xl bg-gradient-brand px-8 py-4 font-bold text-white shadow-[0_0_20px_rgba(60,184,196,0.3)] transition-all hover:shadow-[0_0_30px_rgba(60,184,196,0.5)] hover:-translate-y-1"
                  >
                    Enroll in Program
                    <HiArrowRight className="transition-transform group-hover:translate-x-1" />
                  </button>
                  <button
                    onClick={() => {
                      document.getElementById('curriculum')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="flex items-center justify-center gap-2 rounded-xl bg-surface-elevated border border-primary/20 px-8 py-4 font-bold text-foreground transition-all hover:bg-primary/10 hover:border-primary/40"
                  >
                    View Curriculum
                  </button>
                </div>
              </motion.div>

              {/* Right Side Info Card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="lg:col-span-5"
              >
                <div className="glass-strong rounded-3xl p-8 border border-primary/20 shadow-2xl relative overflow-hidden">
                  <div className={`absolute top-0 left-0 w-full h-2 bg-linear-to-r from-primary ${course.level === 'Beginner' ? 'to-blue-400' : course.level === 'Intermediate' ? 'to-accent' : 'to-purple-400'}`} />

                  <h3 className="text-xl font-bold text-foreground mb-6 flex items-center gap-3">
                    <FaChalkboardTeacher className="text-accent" /> Program Overview
                  </h3>

                  <p className="text-muted leading-relaxed mb-8 text-sm">
                    {course.longDescription}
                  </p>

                  <div className="space-y-6">
                    <div>
                      <h4 className="text-sm font-bold text-foreground uppercase tracking-wider mb-4">Who is this for?</h4>
                      <p className="text-sm text-muted bg-black/20 p-4 rounded-xl border border-white/5">
                        {course.target}
                      </p>
                    </div>

                    <div>
                      <h4 className="text-sm font-bold text-foreground uppercase tracking-wider mb-4">What's Included</h4>
                      <ul className="space-y-3">
                        {course.features.map((feat, idx) => (
                          <li key={idx} className="flex items-center gap-3 text-sm text-foreground/80">
                            <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                              <HiCheck className="h-4 w-4 text-accent" />
                            </div>
                            {feat}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Curriculum Timeline Section */}
        <section id="curriculum" className="py-24 relative">
          <div className="mx-auto max-w-4xl px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="font-display text-4xl font-bold text-foreground mb-4">Course Curriculum</h2>
              <p className="text-muted text-lg">A step-by-step breakdown of your learning journey.</p>
            </div>

            <div className="space-y-6 relative before:absolute before:inset-0 before:ml-6 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-linear-to-b before:from-transparent before:via-primary/20 before:to-transparent">
              {course.modules.map((mod, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group"
                >
                  <div className="flex items-center justify-center w-12 h-12 rounded-full border-4 border-background bg-surface-elevated shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-[0_0_15px_rgba(60,184,196,0.1)] group-hover:border-accent transition-colors z-10">
                    <span className="font-bold text-sm text-foreground">{idx + 1}</span>
                  </div>

                  <div className="w-[calc(100%-4rem)] md:w-[calc(50%-3rem)] glass p-6 rounded-2xl border border-primary/10 group-hover:border-primary/30 transition-all hover:shadow-lg hover:-translate-y-1">
                    <h4 className="text-lg font-bold text-foreground mb-2">{mod.title}</h4>
                    <p className="text-muted text-sm leading-relaxed">{mod.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="mt-20 text-center">
              <button onClick={openLeadModal} className="inline-flex items-center gap-2 rounded-xl bg-surface border border-primary/20 px-8 py-4 font-bold text-foreground transition-all hover:border-accent hover:text-accent">
                Ready to Start? Enroll Now
              </button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </HomeShell>
  );
}
