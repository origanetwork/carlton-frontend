import { HomeShell } from "@/components/layout/HomeShell";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/home/Hero";
import { MarqueeTicker } from "@/components/home/MarqueeTicker";
import { About } from "@/components/home/About";
import { FreeVideos } from "@/components/home/FreeVideos";
import { LearningPath } from "@/components/home/LearningPath";
import { TextMarquee } from "@/components/home/TextMarquee";
import { Mentors } from "@/components/home/Mentors";
import { Testimonials } from "@/components/home/Testimonials";
import { CTA } from "@/components/home/CTA";
import { Courses } from "@/components/home/Courses";
import { Features } from "@/components/home/Features";
import { Services } from "@/components/home/Services";

export default function Home() {
  return (
    <HomeShell>
      <Navbar />
      <main>
        <Hero />
        <MarqueeTicker />
        <About />
        <Services />
        <Courses />
        <FreeVideos />
        <LearningPath />
        <TextMarquee />
        <Features />
        <Mentors />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </HomeShell>
  );
}
