import React from 'react';
import { motion } from 'framer-motion';
import { Palette, Video, PenTool, GraduationCap } from 'lucide-react';

const About = () => {
  const details = [
    { icon: <Palette size={20} />, title: "Beginner Graphic Designer", desc: "Crafting beautiful and engaging visual identities." },
    { icon: <Video size={20} />, title: "Video Editor", desc: "Creating cinematic and rhythmic edits." },
    { icon: <PenTool size={20} />, title: "Creative Storyteller", desc: "Bringing ideas to life through design." },
    { icon: <GraduationCap size={20} />, title: "ICT Undergraduate", desc: "Combining technology with creativity." },
  ];

  return (
    <section id="about" className="section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="glass-card"
          style={{ padding: '60px', position: 'relative', overflow: 'hidden' }}
        >
          {/* Decorative glow */}
          <div style={{ position: 'absolute', top: '-50px', right: '-50px', width: '200px', height: '200px', background: 'var(--color-soft-cyan)', filter: 'blur(80px)', opacity: 0.3, zIndex: 0 }}></div>
          
          <div style={{ position: 'relative', zIndex: 1, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px' }}>
            
            {/* Text side */}
            <div>
              <h2 style={{ fontSize: '2.5rem', marginBottom: '20px' }}>About <span className="text-gradient">Me</span></h2>
              <p style={{ fontSize: '1.1rem', color: '#555', marginBottom: '30px', lineHeight: 1.8 }}>
                I'm Mileesha Perera, a passionate and creative individual on a journey to master the art of visual storytelling. 
                With a deep love for <strong style={{ color: 'var(--color-neon-purple)' }}>branding, social media content, posters, and cinematic edits</strong>, 
                I strive to create designs that not only look stunning but also communicate effectively.
              </p>
              <p style={{ fontSize: '1.1rem', color: '#555', lineHeight: 1.8 }}>
                As an ICT undergraduate, I blend analytical thinking with soft, feminine aesthetics to bring a unique perspective to my creative projects.
              </p>
            </div>

            {/* Timeline / Highlights Side */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              {details.map((item, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + index * 0.1, duration: 0.5 }}
                  className="glass-panel"
                  style={{ display: 'flex', alignItems: 'flex-start', padding: '20px', gap: '20px' }}
                >
                  <div style={{ 
                    width: '50px', 
                    height: '50px', 
                    borderRadius: '50%', 
                    background: 'var(--gradient-iridescent)', 
                    display: 'flex', 
                    justifyContent: 'center', 
                    alignItems: 'center', 
                    color: 'white',
                    flexShrink: 0
                  }}>
                    {item.icon}
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1.2rem', marginBottom: '8px' }}>{item.title}</h3>
                    <p style={{ color: '#666', fontSize: '0.95rem' }}>{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

          </div>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 992px) {
          #about .glass-card > div {
            grid-template-columns: 1fr !important;
          }
        }
        @media (max-width: 600px) {
          #about .glass-card {
            padding: 30px !important;
          }
        }
      `}</style>
    </section>
  );
};

export default About;
