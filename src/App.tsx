import { useEffect } from 'react';
import Home from './components/Home';
import Statement from './components/Statement';
import About from './components/About';
import Experience from './components/Experience';
import Academic from './components/Academic';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { Snowfall } from './components/Snowfall';

function App() {
  useEffect(() => {
    const root = document.documentElement;
    if (
      typeof IntersectionObserver === 'undefined' ||
      (typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches)
    ) {
      return;
    }

    root.classList.add('has-reveal');
    const targets = Array.from(
      document.querySelectorAll<HTMLElement>('main > section:not(.hero), footer.footer')
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -32px 0px' }
    );

    targets.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.92) {
        el.classList.add('is-revealed');
      } else {
        observer.observe(el);
      }
    });

    return () => {
      observer.disconnect();
      root.classList.remove('has-reveal');
    };
  }, []);

  return (
    <div className="min-h-screen overflow-x-clip">
      <main id="top">
        <Home />
        <Statement />
        <About />
        <Experience />
        <Academic />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <Footer />
      <Snowfall />
    </div>
  );
}

export default App;
