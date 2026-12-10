import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import Workflow from "./components/Workflow";
import LiveSites from "./components/LiveSites";
import { Brands, Contact, Experience, Feedback, Footer, Services } from "./components/Sections";

export default function App() {
  return (
    <>
      <a href="#projects" className="sr-only z-[70] rounded-full bg-ink px-4 py-2 text-bg focus:not-sr-only focus:fixed focus:top-4 focus:left-4">
        Skip to content
      </a>
      <Nav />
      <main>
        <Hero />
        <Brands />
        <Projects />
        <LiveSites />
        <Workflow />
        <Services />
        <Experience />
        <Feedback />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
