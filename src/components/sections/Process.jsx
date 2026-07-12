import React from 'react';
import { motion } from 'framer-motion';
import { Search, PenTool, Scissors, Send } from 'lucide-react';

const Process = () => {
  const steps = [
    { id: 1, title: 'Research', icon: <Search size={24} />, desc: 'Understanding the brand, audience, and goals.' },
    { id: 2, title: 'Design', icon: <PenTool size={24} />, desc: 'Crafting the visual assets and layouts.' },
    { id: 3, title: 'Edit', icon: <Scissors size={24} />, desc: 'Refining details, adding motion, and perfecting.' },
    { id: 4, title: 'Deliver', icon: <Send size={24} />, desc: 'Finalizing and exporting in high quality.' },
  ];

  return (
    <section className="section" style={{ padding: '80px 0' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '80px' }}>
          <h2 style={{ fontSize: '2.5rem' }}>Creative <span className="text-gradient">Process</span></h2>
          <p style={{ color: '#666', marginTop: '10px' }}>How I bring ideas from concept to reality.</p>
        </div>

        <div style={{ position: 'relative', maxWidth: '1000px', margin: '0 auto' }}>
          
          {/* Animated Connecting Line (Desktop only ideally, but let's make it responsive) */}
          <div className="process-line-container">
            <motion.div 
              initial={{ width: 0 }}
              whileInView={{ width: '100%' }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
              style={{
                position: 'absolute',
                top: '50px',
                left: 0,
                height: '4px',
                background: 'var(--gradient-iridescent)',
                zIndex: 0,
                borderRadius: '2px',
                boxShadow: '0 0 15px var(--color-lavender)'
              }}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px', position: 'relative', zIndex: 1 }}>
            {steps.map((step, index) => (
              <motion.div 
                key={step.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.3 + 0.5, duration: 0.5 }}
                style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}
              >
                <div 
                  className="glass-card process-icon-wrapper"
                  style={{ 
                    width: '100px', 
                    height: '100px', 
                    borderRadius: '50%', 
                    display: 'flex', 
                    justifyContent: 'center', 
                    alignItems: 'center',
                    marginBottom: '24px',
                    color: 'var(--color-dark-purple)',
                    background: 'rgba(255,255,255,0.8)',
                    position: 'relative'
                  }}
                >
                  {/* Glowing dot that pulses */}
                  <motion.div
                    animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
                    transition={{ repeat: Infinity, duration: 2, delay: index * 0.5 }}
                    style={{ position: 'absolute', inset: -5, borderRadius: '50%', background: 'var(--gradient-iridescent)', zIndex: -1, opacity: 0.5, filter: 'blur(8px)' }}
                  />
                  {step.icon}
                </div>
                
                <h3 style={{ fontSize: '1.2rem', marginBottom: '10px' }}>{step.id}. {step.title}</h3>
                <p style={{ color: '#666', fontSize: '0.9rem' }}>{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
      
      <style>{`
        @media (max-width: 768px) {
          .process-line-container {
            display: none;
          }
          #process .container > div:last-child {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
          }
          .process-icon-wrapper {
            margin-bottom: 15px !important;
          }
        }
      `}</style>
    </section>
  );
};

export default Process;
