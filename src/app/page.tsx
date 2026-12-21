import LenisProvider from "@/components/providers/LenisProvider";
import About from "@/components/sections/About";
import Experience from "@/components/sections/Experience";
import Footer from "@/components/sections/Footer";
import Hero from "@/components/sections/Hero";
import Projects from "@/components/sections/Projects";
import Nav from "@/components/ui/Nav";
import { careerProjects } from "@/data/projects";
import type { ProjectSummary } from "@/types/project";

const projectSummaries: ProjectSummary[] = careerProjects.map(
  ({ slug, company, domain, title, description, tools }) => ({
    slug,
    company,
    domain,
    title,
    description,
    tools: tools.slice(0, 5),
  }),
);

export default function Home() {
  return (
    <LenisProvider>
      <Nav />
      <main className="portfolio-main">
        <Hero projects={projectSummaries} />
        <Projects projects={projectSummaries} />
        <About />
        <Experience />
      </main>
      <Footer />
    </LenisProvider>
  );
}
