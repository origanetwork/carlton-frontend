"use client";

import { HomeShell } from "@/components/layout/HomeShell";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Courses } from "@/components/home/Courses";

export default function CoursesPage() {
  return (
    <HomeShell>
      <Navbar />
      <main className="pt-24 lg:pt-32 pb-0 min-h-[80vh] flex flex-col justify-center">
        <Courses />
      </main>
      <Footer />
    </HomeShell>
  );
}
