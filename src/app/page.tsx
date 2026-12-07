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

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground selection:bg-[#008080]/20 selection:text-[#008080]">
      <Navbar />
      <Hero />
      <HeroStats />
      {/* <TrustedBy /> — enable once real client logos are added */}
      <Services />
      <Products />
      <FeaturedProjects />
      <WhyWorkWithUs />
      <Process />
      {/* Renders only when real quotes are added in Testimonials.tsx */}
      <Testimonials />
      <TechStack />
      <FAQ />
      <Contact />
      <Footer />
    </main>
  );
}
