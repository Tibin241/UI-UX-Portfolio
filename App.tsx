import React, { useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Background } from './components/Background';
import { Projects } from './components/Projects';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { VideoPlayer } from './components/VideoPlayer';
import { CustomCursor } from './components/CustomCursor';

function App() {
  useEffect(() => {
    // Initialize smooth scrolling
    // @ts-ignore
    if (window.Lenis) {
      // @ts-ignore
      const lenis = new window.Lenis();
      function raf(time: number) {
        lenis.raf(time);
        requestAnimationFrame(raf);
      }
      requestAnimationFrame(raf);
    }
  }, []);

  return (
    <div className="relative min-h-screen bg-dark text-white selection:bg-secondary selection:text-white cursor-none">
      <CustomCursor />
      <Background />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <About />
        <Projects />
        <Contact />
      </main>
      <Footer />
      <VideoPlayer />
    </div>
  );
}

export default App;