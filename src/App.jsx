// src/App.jsx
import Navbar from './Components/layout/Navbar';
import Hero from './sections/Hero'
import Experince from './sections/Experience';       // matches your file name
import Projects from './sections/Projects';         // scaffold provided
import Skillcer from './sections/Skills&cer';
import Contact from './sections/Contact';

// RULE: every navLinks url (#hero, #experience, ...) must exist here as a
// <section id="..."> — that's how clicking a nav link finds its target.
// About + Certifications keep their ids even though they're not in the nav.
export default function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Navbar />

      {/* pt-16 = navbar height (h-16), so content isn't hidden under the
          fixed bar. scroll-mt-16 stops anchor jumps from hiding section
          titles behind the navbar. */}
      <main className="pt-16">
        <section id="home" className="scroll-mt-16">
          <Hero />
        </section>

        <section id="experience" className="scroll-mt-16">
          <Experince />
        </section>
        <section id="projects" className="scroll-mt-16">
          <Projects />
        </section>
        <section id="Skills & Certs" className="scroll-mt-16">
          <Skillcer />
        </section>
  
        <section id="contact" className="scroll-mt-16">
          <Contact />
        </section>
      </main>
    </div>
  );
}