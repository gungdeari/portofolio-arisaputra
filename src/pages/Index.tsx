
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import ProjectsExperience from "@/components/ProjectsExperience";
import Education from "@/components/Education";
import Certifications from "@/components/Certifications";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import type { PortfolioProfile } from "@/types/profile";

interface IndexProps {
  profile: PortfolioProfile;
}

const Index = ({ profile }: IndexProps) => (
  <div className="min-h-screen">
    <Navigation />
    <Hero profile={profile} />
    <About profile={profile} />
    <ProjectsExperience />
    <Skills profile={profile} />
    <Education />
    <Certifications />
    <Contact />
    <Footer />
  </div>
);

export default Index;