// src/components/Contact.jsx
import React, { useState, useRef } from 'react';
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaPaperPlane, FaCheck, FaExclamationTriangle } from 'react-icons/fa';
import { send } from 'emailjs-com';

const Contact = () => {
  const formRef = useRef();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [status, setStatus] = useState({ type: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus({ type: '', message: '' });

    try {
      // --- REPLACE THESE THREE STRINGS WITH YOUR ACTUAL EMAILJS KEYS ---
      const result = await send(
        'service_mgzlsfm',   // e.g., 'service_abc123'
        'template_ne127f8',  // e.g., 'template_xyz456'
        {
          from_name: formData.name,
          from_email: formData.email,
          subject: formData.subject,
          message: formData.message,
          to_name: 'Maneesha',
        },
        'UEHXUCwBD9cP2sLT8'    // e.g., 'user_LmnOpQrSt...'
      );

      if (result.status === 200) {
        setStatus({
          type: 'success',
          message: 'Message sent successfully! I\'ll get back to you soon.'
        });
        setFormData({ name: '', email: '', subject: '', message: '' });
      }
    } catch (error) {
      console.error('EmailJS Error:', error);
      setStatus({
        type: 'error',
        message: 'Failed to send message. Please try again or contact me directly.'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section animate-fade-in">
      <div className="container">
        <div className="text-center" style={{ marginBottom: '4rem' }}>
          <h2 className="section-title">
            <span className="gradient-text">Get In Touch</span>
          </h2>
          <div className="title-line"></div>
          <p className="section-subtitle">
            Have a project in mind or want to collaborate? Feel free to reach out!
          </p>
        </div>

        <div className="grid grid-cols-2" style={{ gap: '3rem' }}>
          {/* Contact Information */}
          <div>
            <div className="card" style={{ marginBottom: '2rem' }}>
              <h3 style={{ fontSize: '1.75rem', fontWeight: '600', marginBottom: '1.5rem' }}>Contact Information</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <div style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '50%',
                    background: 'linear-gradient(45deg, rgba(139, 92, 246, 0.2), rgba(59, 130, 246, 0.2))',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginRight: '1rem'
                  }}>
                    <FaEnvelope style={{ color: '#8b5cf6' }} />
                  </div>
                  <div>
                    <h4 style={{ fontWeight: '600' }}>Email</h4>
                    <a 
                      href="mailto:maneeshabalasooriya2002@gmail.com"
                      style={{ color: 'rgba(255, 255, 255, 0.8)', textDecoration: 'none' }}
                    >
                      maneeshabalasooriya2002@gmail.com
                    </a>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <div style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '50%',
                    background: 'linear-gradient(45deg, rgba(59, 130, 246, 0.2), rgba(6, 182, 212, 0.2))',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginRight: '1rem'
                  }}>
                    <FaPhone style={{ color: '#3b82f6' }} />
                  </div>
                  <div>
                    <h4 style={{ fontWeight: '600' }}>Phone</h4>
                    <a 
                      href="tel:+94782879933"
                      style={{ color: 'rgba(255, 255, 255, 0.8)', textDecoration: 'none' }}
                    >
                      +94 78 287 9933
                    </a>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <div style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '50%',
                    background: 'linear-gradient(45deg, rgba(34, 197, 94, 0.2), rgba(52, 211, 153, 0.2))',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginRight: '1rem'
                  }}>
                    <FaMapMarkerAlt style={{ color: '#10b981' }} />
                  </div>
                  <div>
                    <h4 style={{ fontWeight: '600' }}>Location</h4>
                    <p style={{ color: 'rgba(255, 255, 255, 0.8)' }}>Gampaha, Sri Lanka</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="card">
              <h3 style={{ fontSize: '1.75rem', fontWeight: '600', marginBottom: '1.5rem' }}>Quick Links</h3>
              <div className="grid grid-cols-2" style={{ gap: '1rem' }}>
                <a
                  href="https://linkedin.com/in/maneesha-balasooriya"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    padding: '1rem',
                    borderRadius: '12px',
                    background: 'linear-gradient(45deg, rgba(59, 130, 246, 0.1), rgba(37, 99, 235, 0.1))',
                    textAlign: 'center',
                    textDecoration: 'none',
                    color: 'white',
                    transition: 'all 0.3s ease'
                  }}
                >
                  <div style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>👔</div>
                  <span>LinkedIn</span>
                </a>
                <a
                  href="https://github.com/Maneesha-Balasooriya"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    padding: '1rem',
                    borderRadius: '12px',
                    background: 'linear-gradient(45deg, rgba(107, 114, 128, 0.1), rgba(75, 85, 99, 0.1))',
                    textAlign: 'center',
                    textDecoration: 'none',
                    color: 'white',
                    transition: 'all 0.3s ease'
                  }}
                >
                  <div style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>💻</div>
                  <span>GitHub</span>
                </a>
                <a
                  href="#projects"
                  style={{
                    padding: '1rem',
                    borderRadius: '12px',
                    background: 'linear-gradient(45deg, rgba(139, 92, 246, 0.1), rgba(124, 58, 237, 0.1))',
                    textAlign: 'center',
                    textDecoration: 'none',
                    color: 'white',
                    transition: 'all 0.3s ease'
                  }}
                >
                  <div style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>🚀</div>
                  <span>Projects</span>
                </a>
                <a
                  href="#certifications"
                  style={{
                    padding: '1rem',
                    borderRadius: '12px',
                    background: 'linear-gradient(45deg, rgba(34, 197, 94, 0.1), rgba(21, 128, 61, 0.1))',
                    textAlign: 'center',
                    textDecoration: 'none',
                    color: 'white',
                    transition: 'all 0.3s ease'
                  }}
                >
                  <div style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>🏆</div>
                  <span>Certificates</span>
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="card contact-form">
            <h3 style={{ fontSize: '1.75rem', fontWeight: '600', marginBottom: '1.5rem' }}>Send Message</h3>
            
            {/* Status Message */}
            {status.message && (
              <div style={{
                marginBottom: '1.5rem',
                padding: '1rem',
                borderRadius: '12px',
                display: 'flex',
                alignItems: 'center',
                background: status.type === 'success' 
                  ? 'rgba(34, 197, 94, 0.2)' 
                  : 'rgba(239, 68, 68, 0.2)',
                color: status.type === 'success' 
                  ? '#4ade80' 
                  : '#f87171',
                border: status.type === 'success'
                  ? '1px solid rgba(34, 197, 94, 0.3)'
                  : '1px solid rgba(239, 68, 68, 0.3)'
              }}>
                {status.type === 'success' ? (
                  <FaCheck style={{ marginRight: '0.75rem' }} />
                ) : (
                  <FaExclamationTriangle style={{ marginRight: '0.75rem' }} />
                )}
                <span>{status.message}</span>
              </div>
            )}

            <form ref={formRef} onSubmit={handleSubmit}>
              <div className="grid grid-cols-2" style={{ gap: '1rem', marginBottom: '1rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', marginBottom: '0.5rem' }}>Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="form-input"
                    placeholder="Your Name"
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', marginBottom: '0.5rem' }}>Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="form-input"
                    placeholder="your@email.com"
                  />
                </div>
              </div>

              <div style={{ marginBottom: '1rem' }}>
                <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', marginBottom: '0.5rem' }}>Subject</label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="form-input"
                  placeholder="Message Subject"
                />
              </div>

              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', marginBottom: '0.5rem' }}>Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="5"
                  className="form-input"
                  placeholder="Your message here..."
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                style={{
                  width: '100%',
                  padding: '1rem',
                  borderRadius: '12px',
                  fontWeight: '600',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'all 0.3s ease',
                  border: 'none',
                  cursor: isSubmitting ? 'not-allowed' : 'pointer',
                  background: isSubmitting
                    ? '#4b5563'
                    : 'linear-gradient(45deg, #8b5cf6, #3b82f6)',
                  color: 'white',
                  fontSize: '1rem'
                }}
              >
                {isSubmitting ? (
                  <>
                    <span style={{ animation: 'spin 1s linear infinite', marginRight: '0.75rem' }}>⟳</span>
                    Sending...
                  </>
                ) : (
                  <>
                    <FaPaperPlane style={{ marginRight: '0.75rem' }} />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;