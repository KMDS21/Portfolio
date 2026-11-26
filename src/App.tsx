import Home from './components/Home';
import Statement from './components/Statement';
import About from './components/About';
import Experience from './components/Experience';
import Academic from './components/Academic';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen overflow-x-hidden">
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
    </div>
  );
}

export default App;
