import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Layout } from 'lucide-react';

const Sparkle = ({ size, color, delay, top, left, right, bottom }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0, rotate: 0 }}
    animate={{ 
      opacity: [0, 1, 0.5, 1, 0], 
      scale: [0, 1, 0.8, 1.2, 0],
      rotate: [0, 90, 180]
    }}
    transition={{ 
      duration: 4, 
      repeat: Infinity, 
      delay: delay,
      ease: "easeInOut" 
    }}
    style={{
      position: 'absolute',
      top, left, right, bottom,
      width: size,
      height: size,
      zIndex: 30,
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center'
    }}
  >
    <svg width="100%" height="100%" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 0C12 0 12 8.4 12 12C12 15.6 12 24 12 24C12 24 8.4 24 12 24C15.6 24 24 24 24 24C24 24 15.6 24 12 24C8.4 24 0 24 0 24C0 24 8.4 24 12 24C15.6 24 12 15.6 12 12C12 8.4 12 0 12 0Z" fill={color}/>
    </svg>
  </motion.div>
);

const Hero = () => {
  return (
    <section id="home" style={{ 
      minHeight: '100vh', 
      position: 'relative', 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center', 
      justifyContent: 'center',
      paddingTop: '80px',
      overflow: 'hidden',
      background: 'linear-gradient(180deg, var(--color-bg-base) 0%, rgba(255, 210, 230, 0.5) 100%)'
    }}>
      
      {/* Giant Typography Background */}
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        style={{
          position: 'absolute',
          top: '25%',
          width: '100%',
          textAlign: 'center',
          zIndex: 1,
          pointerEvents: 'none'
        }}
      >
        <h1 style={{ 
          fontSize: 'clamp(5rem, 15vw, 15rem)', 
          lineHeight: 0.8, 
          fontFamily: 'var(--font-heading)',
          fontWeight: 900,
          color: 'rgb(184, 182, 255, 0.9)', // Soft lavender transparent text
          textTransform: 'uppercase',
          margin: 0,
          letterSpacing: '-2px'
        }}>
          MILEESHA<br/>PERERA
        </h1>
      </motion.div>

      {/* Center Image Cutout */}
      <motion.div
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, delay: 0.2, ease: "easeOut" }}
        style={{
          position: 'absolute',
          bottom: 0,
          zIndex: 10,
          height: '75vh',
          maxHeight: '800px',
          display: 'flex',
          alignItems: 'flex-end',
        }}
      >
        
        
        <img 
          src="my.png" // Change this to "my-cutout.png" once you have a transparent image!
          alt="Mileesha Perera" 
          style={{ 
            height: '100%', 
            width: 'auto', 
            objectFit: 'contain',
            filter: 'drop-shadow(0 20px 40px rgba(0,0,0,0.15))',
            borderRadius: 'var(--radius-lg)' // Remove this border-radius if using a transparent PNG cutout
          }} 
        />
        
        
        
      </motion.div>

      {/* Bottom Information Row */}
      <div className="container" style={{ position: 'absolute', bottom: '40px', width: '100%', zIndex: 20 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '30px' }}>
          
          {/* Bottom Left: Services */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}
          >
            <h3 style={{ fontSize: '1rem', color: '#888', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '5px' }}>My Expertise</h3>
            {['Graphic Design', 'Video Editing', 'Branding'].map((service, i) => (
              <div key={i} style={{ 
                fontSize: '0.95rem', 
                fontWeight: 600, 
                color: 'var(--color-dark-purple)',
                borderBottom: '1px solid rgba(200, 182, 255, 0.3)',
                paddingBottom: '8px',
                width: '250px'
              }}>
                {service}
              </div>
            ))}
          </motion.div>

          {/* Bottom Right: Call to Action & Socials */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '20px' }}
          >
            <div style={{ textAlign: 'right' }}>
              <p style={{ color: '#888', fontSize: '1.1rem', marginBottom: '5px' }}>Have any project in mind?</p>
              <a href="#contact" style={{ 
                fontSize: '1.4rem', 
                fontWeight: 700, 
                color: 'var(--color-dark-purple)', 
                display: 'flex', 
                alignItems: 'center', 
                gap: '10px',
                textDecoration: 'none'
              }}>
                Let's Work Together <ArrowRight size={24} color="var(--color-neon-purple)" />
              </a>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '12px', marginTop: '20px' }}>
              {['Instagram', 'LinkedIn', 'WhatsApp'].map((social, i) => (
                <a href="#contact" key={i} style={{ 
                  fontSize: '0.85rem', 
                  fontWeight: 600, 
                  color: '#666', 
                  textTransform: 'uppercase', 
                  letterSpacing: '1px',
                  transition: 'color 0.3s ease'
                }}
                onMouseEnter={(e) => e.target.style.color = 'var(--color-neon-purple)'}
                onMouseLeave={(e) => e.target.style.color = '#666'}
                >
                  {social}
                </a>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
      
      {/* Mobile Styles */}
      <style>{`
        @media (max-width: 992px) {
          #home { padding-top: 120px; }
          #home > div:last-child {
            position: relative !important;
            bottom: auto !important;
            margin-top: 40px;
          }
          #home > div:last-child > div {
            flex-direction: column !important;
            align-items: center !important;
            text-align: center;
          }
          #home > div:last-child .container > div > div {
            align-items: center !important;
          }
        }
      `}</style>
    </section>
  );
};

export default Hero;
