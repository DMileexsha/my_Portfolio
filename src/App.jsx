import React from 'react';
import Background from './components/layout/Background';
import CustomCursor from './components/layout/CustomCursor';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';

import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Skills from './components/sections/Skills';
import Portfolio from './components/sections/Portfolio';
import VideoShowcase from './components/sections/VideoShowcase';
import Process from './components/sections/Process';
import Testimonials from './components/sections/Testimonials';
import Contact from './components/sections/Contact';

function App() {
  return (
    <div className="app-wrapper">
      {/* Global Background & Cursor */}
      <Background />
      <div className="desktop-only">
        <CustomCursor />
      </div>

      <Navbar />

      <main>
        <Hero />
        <About />
        <Skills />
        <Portfolio />
        <VideoShowcase />
        <Process />
        <Testimonials />
        <Contact />
      </main>

      <Footer />

      <style>{`
        .app-wrapper {
          position: relative;
          width: 100%;
          overflow: hidden;
        }
        
        .desktop-only {
          display: block;
        }
        
        @media (max-width: 992px) {
          .desktop-only {
            display: none;
          }
        }
      `}</style>
    </div>
  );
}

export default App;
