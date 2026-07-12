import React from 'react';
import { motion } from 'framer-motion';

const Footer = () => {
  return (
    <footer style={{ position: 'relative', padding: '40px 0', textAlign: 'center', overflow: 'hidden' }}>
      <div className="glow-line" style={{ position: 'absolute', top: 0, left: 0 }}></div>
      
      {/* Animated stars background */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, zIndex: -1, opacity: 0.5 }}>
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            animate={{
              opacity: [0.2, 0.8, 0.2],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: Math.random() * 3 + 2,
              repeat: Infinity,
              ease: "easeInOut",
              delay: Math.random() * 2
            }}
            style={{
              position: 'absolute',
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              width: '2px',
              height: '2px',
              backgroundColor: 'var(--color-neon-purple)',
              borderRadius: '50%',
              boxShadow: '0 0 4px var(--color-neon-purple)'
            }}
          />
        ))}
      </div>

      <div className="container">
        <p style={{ fontFamily: 'var(--font-heading)', color: '#666', fontWeight: 500 }}>
          Designed with creativity & coffee ☕
        </p>
        <p style={{ fontSize: '12px', color: '#999', marginTop: '10px' }}>
          © {new Date().getFullYear()} Dilki. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
