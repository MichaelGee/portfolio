import { Nav } from './components/Nav';
import { Hero } from './components/Hero';
import { Intro } from './components/Intro';
import { Marquee } from './components/Marquee';
import { SelectedWork } from './components/SelectedWork';
import { WorkIndex } from './components/WorkIndex';
import { About } from './components/About';
import { Experience } from './components/Experience';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { SmoothScroll } from './components/motion/SmoothScroll';

export default function App() {
  return (
    <>
      <a
        href="#main"
        className="fixed top-3 left-3 z-[60] -translate-y-20 rounded-full bg-accent px-4 py-2 text-sm font-medium text-accent-ink focus:translate-y-0"
      >
        Skip to content
      </a>
      <SmoothScroll />
      <Nav />
      <main id="main">
        <Hero />
        <Intro />
        <Marquee />
        <SelectedWork />
        <WorkIndex />
        <About />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
