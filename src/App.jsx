import { AmbientBackground } from "./components/AmbientBackground";
import { CursorGlow } from "./components/CursorGlow";
import { Nav } from "./components/Nav";
import { ScrollProgress } from "./components/ScrollProgress";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Skills } from "./components/Skills";
import { Projects } from "./components/Projects";
import { Certificates } from "./components/Certificates";
import { HighlightAchievements } from "./components/HighlightAchievements";
import { Experience } from "./components/Experience";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <>
      <AmbientBackground />
      <div className="noise-overlay" aria-hidden />
      <ScrollProgress />
      <CursorGlow />
      <div className="relative z-10">
        <Nav />
        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Certificates />
          <Experience />
          <HighlightAchievements />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
}
