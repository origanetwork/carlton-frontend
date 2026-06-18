"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { HiPlay, HiArrowLeft, HiClock, HiCheckCircle } from "react-icons/hi";
import Image from "next/image";
import Link from "next/link";

export default function DashboardHome() {
  const [selectedCourse, setSelectedCourse] = useState<string | null>(null);

  const purchasedCourse = {
    id: "forex-trading",
    title: "Forex Trading Masterclass",
    description: "Master the art of Forex trading with advanced strategies, market structure analysis, and precise risk management techniques.",
    instructor: "Carlton Team",
    progress: 45,
    thumbnail: "/assets/about.jpg", // Updated to a better visible image
    duration: "12 hours total",
    totalModules: 3,
  };

  const videos = [
    {
      id: 1,
      title: "1. Introduction to Forex Markets",
      duration: "15:00",
      youtubeUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", // Replace with your real YouTube Embed URL
      status: "completed",
    },
    {
      id: 2,
      title: "2. Understanding Market Structure",
      duration: "45:20",
      youtubeUrl: "https://www.youtube.com/embed/tgbNymZ7vqY", // Replace with your real YouTube Embed URL
      status: "completed",
    },
    {
      id: 3,
      title: "3. Technical Analysis Basics",
      duration: "32:10",
      youtubeUrl: "https://www.youtube.com/embed/eIho2S0ZahI", // Replace with your real YouTube Embed URL
      status: "in-progress",
    },
  ];

  if (selectedCourse === "forex-trading") {
    return (
      <div className="max-w-5xl mx-auto space-y-8">
        <button 
          onClick={() => setSelectedCourse(null)}
          className="flex items-center gap-2 text-muted hover:text-foreground transition-colors font-medium text-sm"
        >
          <HiArrowLeft className="h-4 w-4" />
          Back to My Courses
        </button>

        <header>
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display text-3xl font-bold text-foreground"
          >
            {purchasedCourse.title}
          </motion.h1>
          <p className="mt-2 text-foreground/80 font-medium">{purchasedCourse.description}</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {videos.map((video, idx) => (
            <motion.div 
              key={video.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="rounded-3xl border border-primary/20 bg-surface-elevated overflow-hidden shadow-xl"
            >
              <div className="aspect-video w-full bg-black">
                <iframe
                  width="100%"
                  height="100%"
                  src={video.youtubeUrl}
                  title={video.title}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full"
                ></iframe>
              </div>
              <div className="p-5">
                <h3 className="font-bold text-foreground text-lg mb-2">{video.title}</h3>
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-1.5 text-muted font-medium">
                    <HiClock className="h-4 w-4" />
                    {video.duration}
                  </div>
                  {video.status === 'completed' && (
                    <div className="flex items-center gap-1.5 text-green-400 font-bold">
                      <HiCheckCircle className="h-4 w-4" />
                      Completed
                    </div>
                  )}
                  {video.status === 'in-progress' && (
                    <div className="flex items-center gap-1.5 text-primary-bright font-bold">
                      <HiPlay className="h-4 w-4" />
                      In Progress
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <header>
        <h1 className="font-display text-3xl font-bold text-foreground mb-2">My Courses</h1>
        <p className="text-foreground/80 font-medium">Pick up right where you left off.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <motion.div 
          onClick={() => setSelectedCourse(purchasedCourse.id)}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          whileHover={{ y: -5 }}
          className="group cursor-pointer overflow-hidden rounded-3xl border border-primary/20 bg-surface-elevated shadow-xl transition-all hover:shadow-[0_0_25px_rgba(60,184,196,0.15)] hover:border-primary/40 flex flex-col"
        >
          <div className="relative aspect-video w-full overflow-hidden shrink-0 bg-surface-elevated flex items-center justify-center">
            <Image 
              src={purchasedCourse.thumbnail} 
              alt={purchasedCourse.title}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent z-10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="flex items-center gap-2 bg-primary/80 text-white font-bold px-6 py-3 rounded-full backdrop-blur-md shadow-xl">
                <HiPlay className="h-5 w-5" />
                Watch Videos
              </div>
            </div>
          </div>
          
          <div className="p-6 flex flex-col flex-1">
            <div className="flex justify-between items-center text-sm font-semibold mb-3">
              <span className="text-accent">{purchasedCourse.instructor}</span>
              <span className="text-muted">{purchasedCourse.totalModules} Modules</span>
            </div>
            
            <h3 className="font-display text-xl font-bold text-foreground mb-4 group-hover:text-primary-bright transition-colors">
              {purchasedCourse.title}
            </h3>

            <div className="mt-auto pt-4">
              <Link 
                href="/forex-trading"
                onClick={(e) => e.stopPropagation()}
                className="flex items-center justify-center w-full rounded-xl bg-primary/10 border border-primary/30 py-3 text-sm font-bold text-primary-bright hover:bg-primary/20 transition-all hover:shadow-[0_0_20px_rgba(60,184,196,0.25)]"
              >
                View Detail
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
