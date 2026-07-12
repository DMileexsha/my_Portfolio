import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: "Nalin Sathsara",
    role: "University colleague ",
    image: "/review1.jpeg" // Put your screenshot in the public folder and change this name!
  },
  {
    id: 2,
    name: "Shon Quyn",
    role: "Kadawatha Garden Services",
    
    image: "/review2.jpeg" // Leave blank ("") if you only want to use text, or add your image name here!
  },
  {
    id: 3,
    name: "Kawshka Ravindu",
    role: "VFX, 3D Artist, Filmmaker",
    image: "/review3.jpeg"
  }
];

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="section" style={{ background: 'linear-gradient(180deg, transparent, rgba(255, 214, 232, 0.2))' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h2 style={{ fontSize: '2.7rem' }}><span className="text-gradient">Reviews</span></h2>
        </div>

        <div style={{ position: 'relative', maxWidth: '800px', margin: '0 auto' }}>
          
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            {/* Left Button */}
            <button 
              onClick={prev}
              style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-dark-purple)', padding: '10px' }}
            >
              <ChevronLeft size={32} />
            </button>

            {/* Carousel Content */}
            <div style={{ flexGrow: 1, position: 'relative', minHeight: '350px', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentIndex}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.5 }}
                  className="glass-card"
                  style={{ padding: '40px', width: '100%', maxWidth: '600px', textAlign: 'center', position: 'relative' }}
                >
                  {testimonials[currentIndex].image ? (
                    <div style={{ width: '100%', display: 'flex', justifyContent: 'center', marginBottom: '20px' }}>
                      <img 
                        src={testimonials[currentIndex].image} 
                        alt="Client Review" 
                        style={{ maxWidth: '100%', maxHeight: '250px', borderRadius: '12px', objectFit: 'contain', boxShadow: '0 5px 15px rgba(0,0,0,0.1)' }} 
                      />
                    </div>
                  ) : (
                    <Quote size={40} color="var(--color-lavender)" style={{ margin: '0 auto 20px', opacity: 0.5 }} />
                  )}
                  
                  {testimonials[currentIndex].content && (
                    <p style={{ fontSize: '1.2rem', color: '#444', fontStyle: 'italic', marginBottom: '30px', lineHeight: 1.6 }}>
                      "{testimonials[currentIndex].content}"
                    </p>
                  )}
                  <div>
                    <h4 style={{ fontSize: '1.1rem', color: 'var(--color-dark-purple)' }}>{testimonials[currentIndex].name}</h4>
                    <p style={{ fontSize: '0.9rem', color: '#666' }}>{testimonials[currentIndex].role}, {testimonials[currentIndex].company}</p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Right Button */}
            <button 
              onClick={next}
              style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-dark-purple)', padding: '10px' }}
            >
              <ChevronRight size={32} />
            </button>
          </div>
          
          {/* Indicators */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginTop: '20px' }}>
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                style={{
                  width: '10px',
                  height: '10px',
                  borderRadius: '50%',
                  border: 'none',
                  background: currentIndex === idx ? 'var(--color-neon-purple)' : 'rgba(157, 78, 221, 0.2)',
                  cursor: 'pointer',
                  transition: 'all 0.3s'
                }}
              />
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default Testimonials;
