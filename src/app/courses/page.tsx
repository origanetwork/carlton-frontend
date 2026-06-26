"use client";

import { HomeShell } from "@/components/layout/HomeShell";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { motion } from "framer-motion";
import { HiArrowRight, HiCheck } from "react-icons/hi";
import { FaBookOpen } from "react-icons/fa";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { getAllCourses } from "@/services/courseService";

export default function CoursesPage() {
  const { data, isLoading } = useQuery({
    queryKey: ['allCourses'],
    queryFn: getAllCourses
  });

  const courses = data?.all_courses || [];

  return (
    <HomeShell>
      <Navbar />
      <main className="pt-24 lg:pt-32 pb-32 min-h-[80vh] flex flex-col relative overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 bg-[url('/assets/noise.png')] opacity-[0.03] mix-blend-overlay pointer-events-none" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-px bg-linear-to-r from-transparent via-primary/30 to-transparent" />
        <div className="absolute top-32 left-1/4 -translate-x-1/2 w-96 h-96 bg-primary/20 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute top-48 right-1/4 translate-x-1/2 w-96 h-96 bg-accent/10 rounded-full blur-[100px] pointer-events-none" />

        {/* Hero Section */}
        <section className="relative py-16 lg:py-24 text-center z-10 px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-4xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-accent text-sm font-medium mb-8">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
              </span>
              Enrollment Open
            </div>
            
            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-foreground mb-6">
              Master the Markets with <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-linear-to-r from-accent via-primary-light to-accent bg-300% animate-gradient">
                Structured Learning
              </span>
            </h1>
            
            <p className="text-lg md:text-xl text-muted leading-relaxed max-w-2xl mx-auto">
              Choose your path. From absolute beginners to advanced prop firm traders, our institutional-grade curriculum is designed for consistent profitability.
            </p>
          </motion.div>
        </section>

        {/* Course Cards Grid */}
        <section className="relative max-w-7xl mx-auto px-6 lg:px-8 z-10 w-full mt-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 xl:gap-10">
            {isLoading ? (
               <div className="col-span-1 lg:col-span-3 text-center text-foreground font-medium py-16">
                 Loading available courses...
               </div>
            ) : courses.map((course: any, idx: number) => {
              const bgLight = "bg-accent/10";
              const border = "border-accent/20";
              const color = "text-accent";
              const glow = "shadow-[0_0_30px_rgba(60,184,196,0.15)]";
              const isEnrolled = course.is_enrolled;
              
              return (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                className={`group relative flex flex-col rounded-3xl bg-surface-elevated/40 border border-primary/10 backdrop-blur-md transition-all duration-500 hover:-translate-y-2 hover:${glow}`}
              >
                {/* Enrolled Badge */}
                {isEnrolled && (
                  <div className="absolute -top-4 left-0 right-0 flex justify-center z-20">
                    <div className="bg-gradient-brand text-white text-xs font-bold uppercase tracking-wider px-4 py-1.5 rounded-full shadow-lg shadow-primary/30">
                      Already Enrolled
                    </div>
                  </div>
                )}

                {/* Card Header Background */}
                <div className={`absolute top-0 left-0 right-0 h-48 rounded-t-3xl bg-linear-to-b from-accent/10 to-transparent opacity-50 pointer-events-none`} />

                <div className="p-8 lg:p-10 flex flex-col h-full relative z-10">
                  <div className="flex justify-between items-start mb-6">
                    <div className={`h-14 w-14 rounded-2xl ${bgLight} border ${border} flex items-center justify-center`}>
                      <FaBookOpen className={`h-7 w-7 ${color}`} />
                    </div>
                    <div className="flex gap-4 items-end">
                      <div className="flex flex-col items-end">
                        <span className="text-xs font-bold text-muted uppercase tracking-wider mb-1">Duration</span>
                        <span className="text-sm font-medium text-foreground bg-surface/50 px-3 py-1 rounded-full border border-primary/10">
                          {course.duration || 'Flexible'}
                        </span>
                      </div>
                      <div className="flex flex-col items-end">
                        <span className="text-xs font-bold text-muted uppercase tracking-wider mb-1">Language</span>
                        <span className="text-sm font-medium text-foreground bg-surface/50 px-3 py-1 rounded-full border border-primary/10">
                          {course.language || 'English'}
                        </span>
                      </div>
                    </div>
                  </div>

                  <h3 className="text-3xl font-display font-bold text-foreground mb-3">{course.title}</h3>
                  <p className="text-muted leading-relaxed mb-8 min-h-16">
                    {course.description}
                  </p>

                  <div className="mt-auto">

                    <Link href={isEnrolled ? `/dashboard` : `/courses/${course.id}`} className="block w-full">
                      <button className="w-full relative group/btn overflow-hidden rounded-xl border border-primary/20 bg-surface/50 px-6 py-4 transition-all duration-300 hover:border-accent hover:shadow-[0_0_20px_rgba(60,184,196,0.15)]">
                        <div className="absolute inset-0 bg-primary/5 translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300 ease-out" />
                        <span className="relative z-10 flex items-center justify-center font-semibold text-foreground group-hover/btn:text-accent transition-colors">
                          {isEnrolled ? "Go to Dashboard" : "View Course Details"}
                          <HiArrowRight className="ml-2 h-5 w-5 transition-transform group-hover/btn:translate-x-1" />
                        </span>
                      </button>
                    </Link>
                  </div>
                </div>
              </motion.div>
            )})}
          </div>
        </section>
      </main>
      <Footer />
    </HomeShell>
  );
}
