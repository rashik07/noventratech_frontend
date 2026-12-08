import { Navbar } from "@/components/sections/Navbar";
import { Hero, HeroStats } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { Products } from "@/components/sections/Products";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { WhyWorkWithUs } from "@/components/sections/WhyWorkWithUs";
import { Process } from "@/components/sections/Process";
import { Testimonials } from "@/components/sections/Testimonials";
import { TechStack } from "@/components/sections/TechStack";
import { FAQ } from "@/components/sections/FAQ";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";
import { HomeMotionProvider, StackSection } from "@/components/motion";

export default function Home() {
  return (
    <main className="home-display min-h-screen bg-background text-foreground selection:bg-[#008080]/20 selection:text-[#008080]">
      <HomeMotionProvider>
        <Navbar />
        <Hero />

        {/* Each block slides over the previous one with rounded top corners */}
        <StackSection className="bg-white">
          <HeroStats />
          {/* <TrustedBy /> — enable once real client logos are added */}
          <Services />
        </StackSection>

        <StackSection className="bg-gradient-to-b from-[#fff4ec] via-white to-white">
          <Products />
        </StackSection>

        <StackSection className="bg-slate-50">
          <FeaturedProjects />
        </StackSection>

        <StackSection className="bg-gradient-to-b from-[#e8f5f4] via-white to-white">
          <WhyWorkWithUs />
        </StackSection>

        <StackSection className="bg-white">
          <Process />
        </StackSection>

        {/* Renders (in its own stacked block) only when real quotes are added */}
        <Testimonials />

        <StackSection className="bg-slate-50">
          <TechStack />
        </StackSection>

        <StackSection className="bg-white">
          <FAQ />
        </StackSection>

        <StackSection className="bg-gradient-to-b from-[#fff4ec] via-white to-[#e8f5f4]">
          <Contact />
        </StackSection>

        <Footer />
      </HomeMotionProvider>
    </main>
  );
}
