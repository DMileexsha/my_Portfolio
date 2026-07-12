import React from 'react';
import { motion } from 'framer-motion';
import { Play } from 'lucide-react';

const VideoShowcase = () => {
  const featuredVideo = {
    duration: '01:45',
  };

  const smallVideos = [
    { title: 'Landscaping', category: 'Commercial', duration: '00:30', color: '#ffb347', videoSrc:  'https://eu-north-1.console.aws.amazon.com/s3/object/portfolio-videos-mileesha?region=eu-north-1&prefix=Kadawatha+1.mp4'},
    { title: 'Landcaping', category: 'Commercial', duration: '00:15', color: '#ff6b6b', videoSrc: 'https://eu-north-1.console.aws.amazon.com/s3/object/portfolio-videos-mileesha?region=eu-north-1&prefix=Kadawatha+2.mp4' },
    { title: 'Automobile', category: 'Commercial', duration: '00:08', color: '#4ecdc4', videoSrc: 'https://eu-north-1.console.aws.amazon.com/s3/object/portfolio-videos-mileesha?region=eu-north-1&prefix=MileeshaAuto1.mp4' },
    { title: 'Automobile', category: 'Commercial', duration: '00:08', color: '#4ecdc4', videoSrc: 'https://eu-north-1.console.aws.amazon.com/s3/object/portfolio-videos-mileesha?region=eu-north-1&prefix=0620%281%29.mp4' },
    { title: 'Automobile', category: 'Commercial', duration: '00:08', color: '#4ecdc4', videoSrc: 'https://eu-north-1.console.aws.amazon.com/s3/object/portfolio-videos-mileesha?region=eu-north-1&prefix=0627.mp4' }
  ];

  return (
    <section id="process" className="section">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '50px' }}>
          <h2 style={{ fontSize: '2.5rem' }}>Video <span className="text-gradient">Showcase</span></h2>
          <p style={{ color: '#666', marginTop: '10px' }}>Cinematic edits and engaging motion graphics.</p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
          
          {/* Featured Video */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card" 
            style={{ overflow: 'hidden', padding: '10px' }}
          >
            <div style={{ 
              width: '100%', 
              height: '500px', 
              borderRadius: 'var(--radius-md)', 
              background: featuredVideo.color,
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              overflow: 'hidden'
            }}>
              <video src="https://eu-north-1.console.aws.amazon.com/s3/object/portfolio-videos-mileesha?region=eu-north-1&prefix=0627.mp4" controls autoPlay loop muted style={{ width: '100%', height: '100%', objectFit: 'cover', position: 'absolute', top: 0, left: 0, zIndex: 10 }} />

              <motion.div 
                whileHover={{ scale: 1.1 }}
                style={{ 
                  width: '80px', 
                  height: '80px', 
                  borderRadius: '50%', 
                  background: 'rgba(255,255,255,0.2)', 
                  backdropFilter: 'blur(10px)',
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  color: 'white',
                  boxShadow: '0 0 30px rgba(255,255,255,0.3)'
                }}
              >
                <Play size={40} style={{ marginLeft: '6px' }} />
              </motion.div>
              
              <div style={{ position: 'absolute', bottom: '30px', left: '30px', color: 'white' }}>
                <span style={{ display: 'inline-block', padding: '4px 12px', background: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(5px)', borderRadius: '20px', fontSize: '12px', marginBottom: '10px' }}>
                  {featuredVideo.category}
                </span>
                <h3 style={{ fontSize: '2rem', textShadow: '0 2px 10px rgba(0,0,0,0.5)' }}>{featuredVideo.title}</h3>
              </div>
              
              <div style={{ position: 'absolute', bottom: '30px', right: '30px', color: 'white', background: 'rgba(0,0,0,0.5)', padding: '6px 12px', borderRadius: '8px', fontSize: '14px', backdropFilter: 'blur(5px)' }}>
                {featuredVideo.duration}
              </div>
            </div>
          </motion.div>

          {/* Small Video Cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '30px', justifyContent: 'center' }}>
            {smallVideos.map((video, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * index }}
                className="glass-card"
                style={{ padding: '10px', overflow: 'hidden', cursor: 'pointer' }}
                whileHover={{ y: -5 }}
              >
                <div style={{ 
                  width: '100%', 
                  aspectRatio: '9/16', 
                  borderRadius: 'var(--radius-md)', 
                  background: `linear-gradient(45deg, ${video.color}, #333)`,
                  position: 'relative',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  overflow: 'hidden'
                }}>
                   <video src={video.videoSrc} controls style={{ width: '100%', height: '100%', objectFit: 'cover', position: 'absolute', top: 0, left: 0, zIndex: 10 }} />

                  <div style={{ 
                    width: '50px', 
                    height: '50px', 
                    borderRadius: '50%', 
                    background: 'rgba(255,255,255,0.3)', 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center',
                    color: 'white'
                  }}>
                    <Play size={24} style={{ marginLeft: '4px' }} />
                  </div>
                  
                  <div style={{ position: 'absolute', bottom: '15px', right: '15px', color: 'white', background: 'rgba(0,0,0,0.5)', padding: '4px 8px', borderRadius: '6px', fontSize: '12px' }}>
                    {video.duration}
                  </div>
                </div>
                
                <div style={{ padding: '15px 10px 5px' }}>
                  <span style={{ fontSize: '11px', color: 'var(--color-neon-purple)', fontWeight: 600 }}>{video.category}</span>
                  <h4 style={{ fontSize: '1.1rem', marginTop: '4px' }}>{video.title}</h4>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default VideoShowcase;
