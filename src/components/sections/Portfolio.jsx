import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink } from 'lucide-react';
import { image } from 'framer-motion/client';

const projects = [
  { id: 1, title: 'Super Delicious Burger Promotional Poster', category: 'Posters', color: 'linear-gradient(135deg, #FF9A9E 0%, #FECFEF 99%, #FECFEF 100%)', desc: 'A bold and appetizing social media poster designed to promote a fast-food burger deal, featuring dynamic diagonal layouts, clear call-to-actions, and high-contrast typography', software: 'Canva', process: 'Isolated the burger and fries imagery, created a custom textured diagonal background, applied typographic hierarchy for the headers, and added vector badges for the discount and phone number', image: 'src/assets/burger.jpeg' },
  { id: 2, title: 'English Classes Promotional Poster', category: 'Educational', color: 'linear-gradient(120deg, #e0c3fc 0%, #8ec5fc 100%)', desc: 'A bright, engaging promotional poster for English educational classes, featuring multi-colored 3D typography, skill-based icons, a professional teacher profile, and a vivid, sparkling background', software: 'Canva, Chatgpt', process: 'Blended a vibrant sky-blue top with a golden bokeh background, crafted high-impact 3D text styling for the main header, arranged custom feature badges, integrated stock imagery for the teacher and study materials, and framed the bottom call-to-action using contrasting deep blue bands', image: 'src/assets/english classes.jpeg' },
  { id: 3, title: 'Kopi Coffee Shop', category: 'Branding', color: 'linear-gradient(to top, #a18cd1 0%, #fbc2eb 100%)', desc: 'A warm and textured promotional poster designed for a local coffee brand, utilizing a distinct split-screen layout that balances minimalist typography with rich, organic imagery of roasted coffee beans', software: 'Canva', process: 'Created a dynamic half-and-half composition dividing a solid earth-toned block from a high-detail coffee bean pattern texture. Masked a vibrant yellow coffee cup explosion with flying beans to bridge the two halves, added bold, stacked custom typography, and integrated a circular badge motif alongside localized pricing elements', image: 'src/assets/kopi.jpeg' },
  { id: 4, title: 'Educational Tute Cover', category: 'Educational', color: 'linear-gradient(to right, #4facfe 0%, #00f2fe 100%)', desc: 'A clean and professional educational cover page designed for an Advanced Level Biology tuition class module, featuring scientific chemical structures, stylized Sinhala typography, and a circular food-group presentation.', software: 'Illustrator', process: 'Overlayed watermark-style chemical ring structures onto a bright cyan-to-white gradient canvas. Structured clear typographical sections for the unit title and tutor credentials, integrated a high-resolution circular food assembly plate graphic, and balanced the layout with geometric framing strips', image: 'src/assets/unit 02.jpg' },
  { id: 5, title: 'ACCOUNTING', category: 'Social Media', color: 'linear-gradient(to right, #fa709a 0%, #fee140 100%)', desc: 'An informative social media flyer designed for Advanced Level Accounting classes, featuring a structured weekly timetable across multiple regional institutes, curriculum breakdown (Theory & Revision), and tutor credentials', software: 'Canva', process: 'Placed a professional corporate stock image against a dark header accented with bold outline typography. Utilized a custom abstract geometric line pattern for the background texture, created high-contrast yellow brush strokes and dark directional arrows for the schedules, and cleanly sectioned off the right column for lesson details and contact information.', image: 'src/assets/ACCOUNTING.jpg' },
  { id: 6, title: 'Tuition Class Promotional Poster', category: 'Educational', color: 'linear-gradient(to top, #cfd9df 0%, #e2ebf0 100%)', desc: 'A clean and professional social media flyer designed to recruit students for English language classes, featuring a prominent glowing lightbulb graphic filled with educational elements set against a blurred modern classroom background.', software: 'Canva', process: 'Composed a dark blue header panel with clean white Sinhala typography, blended an AI-generated classroom scene with depth of field, centered a glowing lightbulb focal point symbolizing knowledge, and added a high-contrast orange call-out banner paired with clear footer contact information', image: 'src/assets/class.png' },
];

const categories = ['All', 'Posters', 'Branding', 'Educational', 'Social Media', 'Logo Concepts'];

const Portfolio = () => {
  const [filter, setFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);


  const filteredProjects = filter === 'All' ? projects : projects.filter(p => p.category === filter);

  return (
    <section id="portfolio" className="section" style={{ background: 'rgba(255, 255, 255, 0.3)' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <h2 style={{ fontSize: '2.5rem' }}>My <span className="text-gradient">Portfolio</span></h2>
          <p style={{ color: '#666', marginTop: '10px' }}>A selection of my recent design work.</p>
        </div>

        {/* Filter Buttons */}
        <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '10px', marginBottom: '40px' }}>
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              style={{
                padding: '8px 20px',
                borderRadius: '50px',
                border: 'none',
                background: filter === cat ? 'var(--color-neon-purple)' : 'rgba(255,255,255,0.6)',
                color: filter === cat ? '#fff' : '#555',
                cursor: 'pointer',
                fontWeight: 500,
                transition: 'all 0.3s ease',
                boxShadow: filter === cat ? '0 4px 15px rgba(157, 78, 221, 0.3)' : 'none'
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Portfolio Grid */}
        <motion.div layout style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '30px' }}>
          <AnimatePresence>
            {filteredProjects.map(project => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                key={project.id}
                className="glass-card"
                style={{ overflow: 'hidden', cursor: 'pointer', display: 'flex', flexDirection: 'column' }}
                onClick={() => setSelectedProject(project)}
                whileHover={{ y: -10 }}
              >
                {/* Image Placeholder */}
                <img
                   src={project.image}
                   alt={project.title}
                   style={{
                      width: "100%",
                      height: "220px",
                      objectFit: "cover",
                      display: "block"
                   }}
/>
                
                <div style={{ padding: '24px', flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                  <span style={{ fontSize: '12px', color: 'var(--color-neon-purple)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '1px' }}>
                    {project.category}
                  </span>
                  <h3 style={{ fontSize: '1.2rem', marginTop: '8px', marginBottom: '12px' }}>{project.title}</h3>
                  <p style={{ color: '#666', fontSize: '0.9rem', marginBottom: '20px', flexGrow: 1 }}>{project.desc}</p>
                  
                  <div style={{ display: 'flex', alignItems: 'center', color: 'var(--color-dark-purple)', fontWeight: 500, fontSize: '0.9rem' }}>
                    View Project <ExternalLink size={16} style={{ marginLeft: '6px' }} />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div style={{ position: 'fixed', inset: 0, zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }}
              style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(10px)' }}
              onClick={() => setSelectedProject(null)}
            />
            
            {/* Modal Content */}
            <motion.div
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              style={{ 
                background: 'var(--color-bg-base)', 
                width: '100%', 
                maxWidth: '800px', 
                maxHeight: '90vh', 
                borderRadius: '24px', 
                position: 'relative', 
                zIndex: 1001,
                overflowY: 'auto',
                boxShadow: '0 20px 50px rgba(0,0,0,0.2)'
              }}
            >
              <button 
                onClick={() => setSelectedProject(null)}
                style={{ position: 'absolute', top: '20px', right: '20px', background: 'white', border: 'none', borderRadius: '50%', width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}
              >
                <X size={20} />
              </button>

              <div style={{ width: '100%', background: 'rgba(0,0,0,0.03)' }}>
                <img 
                  src={selectedProject.image} 
                  alt={selectedProject.title} 
                  style={{ width: '100%', height: 'auto', display: 'block', maxHeight: 'none' }} 
                />
              </div>
              
              <div style={{ padding: '40px' }}>
                <span style={{ fontSize: '14px', color: 'var(--color-neon-purple)', fontWeight: 600 }}>{selectedProject.category}</span>
                <h2 style={{ fontSize: '2rem', marginTop: '10px', marginBottom: '24px' }}>{selectedProject.title}</h2>
                
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '30px', marginBottom: '40px' }}>
                  <div>
                    <h4 style={{ color: '#888', fontSize: '0.9rem', marginBottom: '8px' }}>Project Overview</h4>
                    <p style={{ color: '#444' }}>{selectedProject.desc}</p>
                  </div>
                  <div>
                    <h4 style={{ color: '#888', fontSize: '0.9rem', marginBottom: '8px' }}>Software Used</h4>
                    <p style={{ color: '#444', fontWeight: 500 }}>{selectedProject.software}</p>
                  </div>
                </div>
                
                <div>
                  <h3 style={{ fontSize: '1.2rem', marginBottom: '16px' }}>Design Process</h3>
                  <div className="glass-panel" style={{ padding: '24px' }}>
                    <p style={{ color: '#555', lineHeight: 1.7 }}>{selectedProject.process}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
};

export default Portfolio;
