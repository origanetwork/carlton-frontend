"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { HiPlay, HiArrowLeft, HiVideoCamera } from "react-icons/hi";
import Image from "next/image";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { getEnrolledCourses, getCourseDetails, getSubjectDetails, getTopicDetails } from "@/services/courseService";

export default function DashboardHome() {
  const [selectedCourseId, setSelectedCourseId] = useState<string | null>(null);
  const [selectedSubjectId, setSelectedSubjectId] = useState<string | null>(null);
  const [selectedTopicId, setSelectedTopicId] = useState<string | null>(null);

  // Fetch all enrolled courses
  const { data: courses = [], isLoading: isLoadingCourses, error } = useQuery({
    queryKey: ['enrolledCourses'],
    queryFn: getEnrolledCourses,
  });

  // Fetch details of selected course
  const { data: selectedCourse, isLoading: isLoadingDetails } = useQuery({
    queryKey: ['courseDetails', selectedCourseId],
    queryFn: () => getCourseDetails(selectedCourseId!),
    enabled: !!selectedCourseId,
  });

  // Fetch details of selected subject
  const { data: selectedSubject, isLoading: isLoadingSubject } = useQuery({
    queryKey: ['subjectDetails', selectedSubjectId],
    queryFn: () => getSubjectDetails(selectedSubjectId!),
    enabled: !!selectedSubjectId,
  });

  // Fetch details of selected topic
  const { data: selectedTopic, isLoading: isLoadingTopic } = useQuery({
    queryKey: ['topicDetails', selectedTopicId],
    queryFn: () => getTopicDetails(selectedTopicId!),
    enabled: !!selectedTopicId,
  });

  if (isLoadingCourses) {
    return <div className="p-8 text-center text-foreground font-medium">Loading your courses...</div>;
  }

  if (error) {
    return <div className="p-8 text-center text-red-500 font-medium">Failed to load courses.</div>;
  }

  // ==== TOPIC VIEW ====
  if (selectedTopicId) {
    if (isLoadingTopic) return <div className="p-8 text-center text-foreground font-medium">Loading topic...</div>;

    return (
      <div className="max-w-5xl mx-auto space-y-8">
        <button 
          onClick={() => setSelectedTopicId(null)}
          className="flex items-center gap-2 text-muted hover:text-foreground transition-colors font-medium text-sm"
        >
          <HiArrowLeft className="h-4 w-4" />
          Back to Subject
        </button>

        <header>
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display text-3xl font-bold text-foreground"
          >
            {selectedTopic?.name}
          </motion.h1>
        </header>

        {selectedTopic?.tp_stream_videos && selectedTopic.tp_stream_videos.length > 0 ? (
          <div className="grid grid-cols-1 gap-8">
            {selectedTopic.tp_stream_videos.map((video: any, idx: number) => (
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
                    src={`https://player.tpstreams.com/?video=${video.id}`} // Replace with actual TPStream embed URL logic if different
                    title={video.title}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full"
                  ></iframe>
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-foreground text-lg">{video.title}</h3>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="p-8 text-center text-muted font-medium bg-surface-elevated rounded-3xl border border-primary/10">
            No videos available for this topic yet.
          </div>
        )}
      </div>
    );
  }

  // ==== SUBJECT VIEW ====
  if (selectedSubjectId) {
    if (isLoadingSubject) return <div className="p-8 text-center text-foreground font-medium">Loading subject...</div>;

    return (
      <div className="max-w-5xl mx-auto space-y-8">
        <button 
          onClick={() => setSelectedSubjectId(null)}
          className="flex items-center gap-2 text-muted hover:text-foreground transition-colors font-medium text-sm"
        >
          <HiArrowLeft className="h-4 w-4" />
          Back to Course
        </button>

        <header>
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display text-3xl font-bold text-foreground"
          >
            {selectedSubject?.name || selectedSubject?.title}
          </motion.h1>
          <p className="mt-2 text-foreground/80 font-medium">{selectedSubject?.description}</p>
        </header>

        {/* Subject Videos */}
        {selectedSubject?.tp_stream_videos && selectedSubject.tp_stream_videos.length > 0 && (
          <div className="mb-8">
            <h2 className="text-xl font-bold mb-4 text-foreground">Subject Videos</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {selectedSubject.tp_stream_videos.map((video: any, idx: number) => (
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
                      src={`https://player.tpstreams.com/?video=${video.id}`}
                      title={video.title}
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="w-full h-full"
                    ></iframe>
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold text-foreground">{video.title}</h3>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* Topics List */}
        <div>
          <h2 className="text-xl font-bold mb-4 text-foreground">Topics</h2>
          <div className="space-y-4">
            {selectedSubject?.topics?.map((topic: any, idx: number) => (
              <motion.div 
                key={topic.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="flex items-center justify-between p-5 rounded-2xl border border-primary/20 bg-surface-elevated shadow-sm hover:shadow-md transition-shadow"
              >
                <div>
                  <h3 className="font-bold text-foreground text-lg">{topic.name}</h3>
                </div>
                <button
                  onClick={() => setSelectedTopicId(topic.id)}
                  className="inline-flex items-center gap-2 bg-primary/10 text-primary-bright px-4 py-2 rounded-xl font-bold hover:bg-primary/20 transition-colors"
                >
                  <HiVideoCamera className="h-5 w-5" />
                  Watch
                </button>
              </motion.div>
            ))}

            {(!selectedSubject?.topics || selectedSubject.topics.length === 0) && (
              <div className="p-8 text-center text-muted font-medium bg-surface-elevated rounded-3xl border border-primary/10">
                No topics available for this subject yet.
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // ==== COURSE VIEW ====
  if (selectedCourseId) {
    if (isLoadingDetails) return <div className="p-8 text-center text-foreground font-medium">Loading course details...</div>;

    return (
      <div className="max-w-5xl mx-auto space-y-8">
        <button 
          onClick={() => setSelectedCourseId(null)}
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
            {selectedCourse?.title}
          </motion.h1>
          <p className="mt-2 text-foreground/80 font-medium">{selectedCourse?.description}</p>
        </header>

        {/* Course Videos */}
        {selectedCourse?.tp_stream_videos && selectedCourse.tp_stream_videos.length > 0 && (
          <div className="mb-8">
            <h2 className="text-xl font-bold mb-4 text-foreground">Course Overview Videos</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {selectedCourse.tp_stream_videos.map((video: any, idx: number) => (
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
                      src={`https://player.tpstreams.com/?video=${video.id}`}
                      title={video.title}
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="w-full h-full"
                    ></iframe>
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold text-foreground">{video.title}</h3>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* Subjects List */}
        <div>
          <h2 className="text-xl font-bold mb-4 text-foreground">Course Subjects</h2>
          <div className="space-y-6">
            {selectedCourse?.subjects?.map((subject: any, idx: number) => (
              <motion.div 
                key={subject.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="rounded-3xl border border-primary/20 bg-surface-elevated overflow-hidden shadow-xl p-6"
              >
                <h3 className="font-bold text-foreground text-xl mb-2">{subject.title || subject.name}</h3>
                <p className="text-muted text-sm mb-4">{subject.description}</p>
                
                <button
                  onClick={() => setSelectedSubjectId(subject.id)}
                  className="inline-flex items-center gap-2 bg-primary/10 text-primary-bright px-4 py-2 rounded-xl font-bold hover:bg-primary/20 transition-colors"
                >
                  <HiPlay className="h-5 w-5" />
                  View Topics & Videos
                </button>
              </motion.div>
            ))}

            {(!selectedCourse?.subjects || selectedCourse.subjects.length === 0) && (
              <div className="p-8 text-center text-muted font-medium bg-surface-elevated rounded-3xl border border-primary/10">
                No subjects available for this course yet.
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // ==== MAIN COURSES VIEW ====
  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <header>
        <h1 className="font-display text-3xl font-bold text-foreground mb-2">My Courses</h1>
        <p className="text-foreground/80 font-medium">Pick up right where you left off.</p>
      </header>

      {courses.length === 0 ? (
        <div className="p-8 text-center border border-primary/20 bg-surface-elevated rounded-3xl">
          <p className="text-foreground/80 font-medium">You are not enrolled in any courses yet.</p>
          <Link href="/courses" className="mt-4 inline-block bg-primary text-white font-bold py-2 px-6 rounded-full">
            Browse Courses
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course: any) => (
            <motion.div 
              key={course.id}
              onClick={() => setSelectedCourseId(course.id)}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ y: -5 }}
              className="group cursor-pointer overflow-hidden rounded-3xl border border-primary/20 bg-surface-elevated shadow-xl transition-all hover:shadow-[0_0_25px_rgba(60,184,196,0.15)] hover:border-primary/40 flex flex-col"
            >
              <div className="relative aspect-video w-full overflow-hidden shrink-0 bg-surface-elevated flex items-center justify-center">
                {/* Fallback placeholder image */}
                <Image 
                  src="/assets/about.jpg" 
                  alt={course.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent z-10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="flex items-center gap-2 bg-primary/80 text-white font-bold px-6 py-3 rounded-full backdrop-blur-md shadow-xl">
                    <HiPlay className="h-5 w-5" />
                    Open Course
                  </div>
                </div>
              </div>
              
              <div className="p-6 flex flex-col flex-1">
                <div className="flex justify-between items-center text-sm font-semibold mb-3">
                  <span className="text-accent">Carlton Team</span>
                  <span className="text-muted">{course.duration || 0} Hours</span>
                </div>
                
                <h3 className="font-display text-xl font-bold text-foreground mb-4 group-hover:text-primary-bright transition-colors">
                  {course.title}
                </h3>

                <div className="mt-auto pt-4">
                  <button 
                    className="flex items-center justify-center w-full rounded-xl bg-primary/10 border border-primary/30 py-3 text-sm font-bold text-primary-bright hover:bg-primary/20 transition-all hover:shadow-[0_0_20px_rgba(60,184,196,0.25)]"
                  >
                    View Detail
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
