import React from 'react';
import { motion } from 'framer-motion';

const Skills = () => {
  const skillCategories = [
    {
      title: "Design",
      skills: ["Photoshop","Canva", "Figma"]
    },
    {
      title: "Video Editing",
      skills: ["CapCut"]
    },
    {
      title: "Creative Skills",
      skills: ["Branding", "Social Media Design", "Color Theory", "Typography", "Storytelling", "Reels Editing"]
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <section id="skills" className="section">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h2 style={{ fontSize: '2.5rem' }}>My <span className="text-gradient">Skills</span></h2>
          <p style={{ color: '#666', marginTop: '10px' }}>Tools and disciplines I use to bring ideas to life.</p>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}
        >
          {skillCategories.map((category, index) => (
            <motion.div key={index} variants={cardVariants} className="glass-card" style={{ padding: '40px 30px' }}>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '30px', textAlign: 'center', color: 'var(--color-dark-purple)' }}>
                {category.title}
              </h3>
              
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', justifyContent: 'center' }}>
                {category.skills.map((skill, sIndex) => (
                  <motion.span 
                    key={sIndex}
                    className="skill-pill"
                    whileHover={{ scale: 1.05, backgroundColor: 'var(--color-lavender)', color: '#fff', borderColor: 'var(--color-lavender)' }}
                    transition={{ type: "spring", stiffness: 400, damping: 10 }}
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
