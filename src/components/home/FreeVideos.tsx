"use client";

import { motion } from "framer-motion";
import { HiPlay } from "react-icons/hi";

const VIDEOS = [
  {
    id: "1",
    title: "Forex Trading for Beginners",
    embedUrl: "https://www.youtube.com/embed/xTUtoar0-Qk", // Placeholder, user can update
  },
  {
    id: "2",
    title: "Understanding Market Structure",
    embedUrl: "https://www.youtube.com/embed/6mR8A0S68A4", // Placeholder
  },
  {
    id: "3",
    title: "Risk Management Strategies",
    embedUrl: "https://www.youtube.com/embed/9zR5fF6D1yM", // Placeholder
  }
];

export function FreeVideos() {
  return (
    <section className="relative overflow-hidden py-24 sm:py-32">
      <div className="absolute inset-0 bg-surface-elevated/30" />
      
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-sm font-semibold text-accent mb-6"
          >
            <HiPlay className="h-4 w-4" />
            Free Previews
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
          >
            Sneak Peek Into Our <span className="text-gradient-brand">Content</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-6 text-lg leading-8 text-foreground/80 font-medium"
          >
            Watch some of our free educational content before you decide to enroll in the full masterclass.
          </motion.p>
        </div>

        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 md:grid-cols-3">
          {VIDEOS.map((video, idx) => (
            <motion.div
              key={video.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15 }}
              className="group relative overflow-hidden rounded-3xl border border-primary/20 bg-surface-elevated shadow-xl transition-all hover:border-primary/40 hover:shadow-[0_0_30px_rgba(60,184,196,0.15)]"
            >
              <div className="aspect-video w-full relative bg-background">
                <iframe
                  className="absolute inset-0 w-full h-full"
                  src={video.embedUrl}
                  title={video.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
              <div className="p-6">
                <h3 className="font-display text-xl font-bold text-foreground">
                  {video.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
