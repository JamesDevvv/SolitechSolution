import Hero from "@/components/Hero";
import Capabilities from "@/components/Capabilities";
import HowWeWork from "@/components/HowWeWork";
import ProjectsGrid from "@/components/ProjectsGrid";
import LearningHub from "@/components/LearningHub";
import CTASection from "@/components/CTASection";

export default function Home() {
  return (
    <main className="relative">
      <Hero />
      <Capabilities />
      <HowWeWork />
      <ProjectsGrid />
      <LearningHub />
      <CTASection />
    </main>
  );
}
