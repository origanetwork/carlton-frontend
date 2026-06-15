"use client";

import { motion } from "framer-motion";
import { HiPlay, HiClock, HiCheckCircle, HiArrowRight } from "react-icons/hi";
import Image from "next/image";
import Link from "next/link";

export default function DashboardHome() {
  const currentCourse = {
    title: "Forex Trading Masterclass",
    module: "Module 2: Technical Analysis Mastery",
    progress: 45, // percentage
    thumbnail: "/assets/connect.png", // Or some placeholder
    durationLeft: "12 hours left",
  };

  const otherCourses = [
    {
      title: "Advanced SMC Strategies",
      level: "Advanced",
      status: "Available",
      thumbnail: "/assets/connect.png",
    },
    {
      title: "Trading Psychology & Discipline",
      level: "Intermediate",
      status: "Available",
      thumbnail: "/assets/connect.png",
    },
  ];

  return (
    <div className="max-w-5xl mx-auto space-y-12">
      <header>
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-display text-3xl md:text-4xl font-bold text-foreground"
        >
          Welcome back, <span className="text-gradient-brand">Trader</span>
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="mt-2 text-foreground/80 font-medium"
        >
          Pick up right where you left off.
        </motion.p>
      </header>

      {/* Current Course Section */}
      <section>
        <h2 className="text-xl font-bold text-foreground mb-6 flex items-center gap-2">
          <span className="h-6 w-1 rounded-full bg-primary inline-block" />
          Current Course
        </h2>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="group relative overflow-hidden rounded-3xl border border-primary/20 bg-surface-elevated shadow-xl"
        >
          <div className="absolute inset-0 bg-linear-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          
          <div className="flex flex-col md:flex-row">
            <div className="relative w-full md:w-2/5 aspect-video md:aspect-auto h-48 md:h-auto overflow-hidden">
              <div className="absolute inset-0 bg-primary/20 mix-blend-overlay z-10" />
              <Image 
                src={currentCourse.thumbnail} 
                alt={currentCourse.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/80 to-transparent z-10 flex items-end p-6">
                <div className="flex items-center gap-2 text-primary-bright font-semibold text-sm bg-black/40 backdrop-blur-md px-3 py-1.5 rounded-full border border-primary/30">
                  <HiPlay className="h-4 w-4" />
                  Resume
                </div>
              </div>
            </div>

            <div className="p-6 md:p-8 flex-1 flex flex-col justify-center relative z-20">
              <div className="flex items-center gap-2 text-accent text-sm font-semibold mb-3">
                <HiClock className="h-4 w-4" />
                {currentCourse.durationLeft}
              </div>
              
              <h3 className="font-display text-2xl font-bold text-foreground mb-2">
                {currentCourse.title}
              </h3>
              <p className="text-foreground/80 font-medium mb-6">
                <span className="text-foreground font-semibold">Up Next:</span> {currentCourse.module}
              </p>

              {/* Progress Bar */}
              <div className="mt-auto">
                <div className="flex justify-between text-sm font-medium mb-2">
                  <span className="text-foreground/90">Overall Progress</span>
                  <span className="text-primary-bright">{currentCourse.progress}%</span>
                </div>
                <div className="h-2.5 w-full bg-background rounded-full overflow-hidden border border-primary/10">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${currentCourse.progress}%` }}
                    transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
                    className="h-full bg-linear-to-r from-primary to-primary-bright rounded-full relative"
                  >
                    <div className="absolute inset-0 bg-white/20 w-full h-full animate-pulse" />
                  </motion.div>
                </div>
              </div>

              <div className="mt-8">
                <Link 
                  href="/forex-trading"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary/10 border border-primary/30 px-6 py-3 text-sm font-bold text-primary-bright hover:bg-primary/20 hover:border-primary/50 transition-all group-hover:shadow-[0_0_20px_rgba(60,184,196,0.2)]"
                >
                  Continue Learning
                  <HiArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Other Courses */}
      <section>
        <h2 className="text-xl font-bold text-foreground mb-6 flex items-center gap-2">
          <span className="h-6 w-1 rounded-full bg-accent inline-block" />
          Recommended For You
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {otherCourses.map((course, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + (idx * 0.1) }}
              className="group relative overflow-hidden rounded-2xl border border-primary/10 bg-surface-elevated/50 p-5 hover:border-primary/30 hover:bg-surface-elevated transition-all"
            >
              <div className="flex gap-4 items-center">
                <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-background border border-primary/20">
                  <Image 
                    src={course.thumbnail}
                    alt={course.title}
                    fill
                    className="object-cover opacity-60 group-hover:opacity-100 transition-opacity"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/40 group-hover:bg-transparent transition-colors">
                    <HiCheckCircle className="h-6 w-6 text-primary/50 group-hover:opacity-0 transition-opacity" />
                  </div>
                </div>
                
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-accent mb-1">
                    {course.level}
                  </div>
                  <h3 className="font-bold text-foreground text-lg leading-tight mb-2">
                    {course.title}
                  </h3>
                  <Link 
                    href="/courses"
                    className="text-sm font-medium text-primary-bright hover:underline"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
