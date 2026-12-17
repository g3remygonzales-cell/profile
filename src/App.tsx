import { MotionConfig } from 'framer-motion';
import About from './components/About';
import Contact from './components/Contact';
import Experience from './components/Experience';
import Hero from './components/Hero';
import Nav from './components/Nav';
import Projects from './components/Projects';
import Skills from './components/Skills';
import { profile } from './data/profile';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Nav />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </main>
      <footer className="border-t border-line px-5 py-8 text-center text-sm text-muted">
        © {new Date().getFullYear()} {profile.fullName}. Designed & built with React, TypeScript, Tailwind CSS and Framer Motion.
      </footer>
    </MotionConfig>
  );
}
