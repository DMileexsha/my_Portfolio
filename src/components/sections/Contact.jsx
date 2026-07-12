import React from 'react';
import { motion } from 'framer-motion';
import { FaWhatsapp, FaLinkedin, FaInstagram, FaBehance, FaTiktok } from 'react-icons/fa';
import { SiGmail } from 'react-icons/si';

const Contact = () => {
  const [result, setResult] = React.useState("");
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const onSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    setResult("Sending....");
    
    const formData = new FormData(event.target);
    formData.append("access_key", "cbe1ad56-461a-41a5-af9b-514546c69a32");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });
      const data = await response.json();

      if (data.success) {
        setResult("Message Sent Successfully! 🎉");
        event.target.reset();
      } else {
        console.log("Error", data);
        setResult(data.message);
      }
    } catch (error) {
      console.error(error);
      setResult("Something went wrong. Please try again.");
    }
    
    setIsSubmitting(false);
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-card"
          style={{ padding: '60px', position: 'relative', overflow: 'hidden' }}
        >
          {/* Decorative Blob */}
          <div style={{ position: 'absolute', bottom: '-100px', left: '-100px', width: '300px', height: '300px', background: 'var(--color-lavender)', filter: 'blur(100px)', opacity: 0.4, zIndex: 0 }} />

          <div style={{ position: 'relative', zIndex: 1, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px' }}>
            
            {/* Contact Info */}
            <div>
              <h2 style={{ fontSize: '3rem', marginBottom: '20px' }}>Let's <span className="text-gradient">Connect!</span></h2>
              <p style={{ color: '#555', fontSize: '1.1rem', marginBottom: '40px' }}>
                Have a project in mind, or just want to say hi? Feel free to reach out. I'm always open to discussing new projects, creative ideas, or opportunities.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <a href="mailto:dilkimileesha@gmail.com" className="contact-link">
                  <div className="contact-icon"><SiGmail size={20} /></div>
                  dilkimileesha@gmail.com
                </a>
                <a href="https://wa.me/741647998" className="contact-link" target="_blank" rel="noopener noreferrer">
                  <div className="contact-icon" style={{ color: '#25D366', background: 'rgba(37, 211, 102, 0.1)' }}><FaWhatsapp size={22} /></div>
                  WhatsApp
                </a>
                
                <div style={{ display: 'flex', gap: '15px', marginTop: '20px' }}>
                  <a href="https://www.linkedin.com/in/mileesha-perera-2002328m" className="social-icon" title="LinkedIn" target="_blank" rel="noopener noreferrer" style={{ color: '#0A66C2' }}><FaLinkedin size={22} /></a>
                  <a href="https://vt.tiktok.com/ZSXLyTQQp/" className="social-icon" title="TikTok" target="_blank" rel="noopener noreferrer" style={{ color: '#E1306C' }}><FaTiktok size={22} /></a>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <form onSubmit={onSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div className="input-group">
                  <label>Name</label>
                  <input type="text" name="name" placeholder="John Doe" required />
                </div>
                <div className="input-group">
                  <label>Email</label>
                  <input type="email" name="email" placeholder="john@example.com" required />
                </div>
                <div className="input-group">
                  <label>Message</label>
                  <textarea name="message" rows="5" placeholder="Tell me about your project..." required></textarea>
                </div>
                <button type="submit" className="btn-primary" disabled={isSubmitting} style={{ alignSelf: 'flex-start', marginTop: '10px', opacity: isSubmitting ? 0.7 : 1, cursor: isSubmitting ? 'not-allowed' : 'pointer' }}>
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </button>
                <span style={{ fontSize: '0.9rem', color: result.includes('Successfully') ? '#25D366' : 'var(--color-neon-purple)', fontWeight: 500, minHeight: '20px' }}>
                  {result}
                </span>
              </form>
            </div>

          </div>
        </motion.div>
      </div>

      <style>{`
        .contact-link {
          display: flex;
          align-items: center;
          gap: 15px;
          color: #444;
          font-weight: 500;
          transition: color 0.3s;
        }
        .contact-link:hover {
          color: var(--color-neon-purple);
        }
        .contact-icon {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: rgba(200, 182, 255, 0.3);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--color-neon-purple);
        }
        .social-icon {
          width: 45px;
          height: 45px;
          border-radius: 50%;
          background: white;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #555;
          box-shadow: var(--shadow-soft);
          transition: all 0.3s;
        }
        .social-icon:hover {
          transform: translateY(-3px);
          background: var(--color-neon-purple);
          color: white;
          box-shadow: 0 5px 15px rgba(157, 78, 221, 0.3);
        }
        .input-group {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .input-group label {
          font-size: 0.9rem;
          color: #555;
          font-weight: 500;
        }
        .input-group input, .input-group textarea {
          padding: 15px;
          border-radius: 12px;
          border: 1px solid rgba(255,255,255,0.8);
          background: rgba(255,255,255,0.5);
          backdrop-filter: blur(5px);
          font-family: inherit;
          transition: all 0.3s;
          outline: none;
        }
        .input-group input:focus, .input-group textarea:focus {
          border-color: var(--color-lavender);
          background: rgba(255,255,255,0.8);
          box-shadow: 0 0 0 3px rgba(200, 182, 255, 0.2);
        }
        
        @media (max-width: 992px) {
          #contact .glass-card > div {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
};

export default Contact;
