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
      const result = await send(
        'service_mgzlsfm',
        'template_ne127f8',
        {
          from_name: formData.name,
          from_email: formData.email,
          subject: formData.subject,
          message: formData.message,
          to_name: 'Maneesha',
        },
        'UEHXUCwBD9cP2sLT8'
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

  const styles = {
    section: {
      padding: '80px 0',
      background: 'linear-gradient(180deg, #0a0a0a 0%, #1a1a2e 100%)'
    },
    container: {
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '0 20px'
    },
    textCenter: {
      textAlign: 'center',
      marginBottom: '4rem'
    },
    title: {
      fontSize: '48px',
      fontWeight: '700',
      marginBottom: '16px',
      color: '#ffffff'
    },
    titleLine: {
      width: '96px',
      height: '4px',
      background: 'linear-gradient(45deg, #ffffff, #cccccc)',
      margin: '0 auto 24px',
      borderRadius: '2px'
    },
    subtitle: {
      color: 'rgba(255, 255, 255, 0.7)',
      maxWidth: '768px',
      margin: '0 auto',
      fontSize: '18px',
      lineHeight: '1.6'
    },
    gridContainer: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '3rem'
    },
    card: {
      background: 'rgba(255, 255, 255, 0.05)',
      backdropFilter: 'blur(10px)',
      border: '1px solid rgba(255, 255, 255, 0.1)',
      borderRadius: '16px',
      padding: '24px',
      transition: 'all 0.3s ease'
    },
    cardTitle: {
      fontSize: '1.75rem',
      fontWeight: '600',
      marginBottom: '1.5rem',
      color: '#ffffff'
    },
    contactItem: {
      display: 'flex',
      alignItems: 'center',
      marginBottom: '1.5rem'
    },
    iconContainer: {
      width: '48px',
      height: '48px',
      borderRadius: '50%',
      background: 'rgba(255, 255, 255, 0.1)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: '1rem',
      border: '1px solid rgba(255, 255, 255, 0.2)'
    },
    contactInfo: {
      display: 'flex',
      flexDirection: 'column',
      gap: '1.5rem'
    },
    contactLabel: {
      fontWeight: '600',
      color: '#ffffff',
      marginBottom: '0.25rem'
    },
    contactValue: {
      color: 'rgba(255, 255, 255, 0.8)',
      textDecoration: 'none'
    },
    quickLinksGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(2, 1fr)',
      gap: '1rem'
    },
    quickLink: {
      padding: '1rem',
      borderRadius: '12px',
      background: 'rgba(255, 255, 255, 0.05)',
      textAlign: 'center',
      textDecoration: 'none',
      color: 'rgba(255, 255, 255, 0.9)',
      transition: 'all 0.3s ease',
      border: '1px solid rgba(255, 255, 255, 0.1)'
    },
    quickLinkIcon: {
      fontSize: '1.5rem',
      marginBottom: '0.5rem'
    },
    statusMessage: {
      marginBottom: '1.5rem',
      padding: '1rem',
      borderRadius: '12px',
      display: 'flex',
      alignItems: 'center',
      fontSize: '0.875rem'
    },
    statusSuccess: {
      background: 'rgba(34, 197, 94, 0.2)',
      border: '1px solid rgba(34, 197, 94, 0.3)',
      color: '#4ade80'
    },
    statusError: {
      background: 'rgba(255, 255, 255, 0.1)',
      border: '1px solid rgba(255, 255, 255, 0.2)',
      color: '#ff6b6b'
    },
    formGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(2, 1fr)',
      gap: '1rem',
      marginBottom: '1rem'
    },
    formLabel: {
      display: 'block',
      fontSize: '0.875rem',
      fontWeight: '500',
      marginBottom: '0.5rem',
      color: 'rgba(255, 255, 255, 0.9)'
    },
    formInput: {
      width: '100%',
      padding: '0.75rem 1rem',
      borderRadius: '8px',
      background: 'rgba(255, 255, 255, 0.05)',
      border: '1px solid rgba(255, 255, 255, 0.2)',
      color: 'rgba(255, 255, 255, 0.9)',
      fontSize: '0.875rem',
      transition: 'all 0.3s ease',
      outline: 'none'
    },
    textarea: {
      width: '100%',
      padding: '0.75rem 1rem',
      borderRadius: '8px',
      background: 'rgba(255, 255, 255, 0.05)',
      border: '1px solid rgba(255, 255, 255, 0.2)',
      color: 'rgba(255, 255, 255, 0.9)',
      fontSize: '0.875rem',
      transition: 'all 0.3s ease',
      outline: 'none',
      resize: 'vertical'
    },
    submitButton: {
      width: '100%',
      padding: '1rem',
      borderRadius: '12px',
      fontWeight: '600',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      transition: 'all 0.3s ease',
      border: 'none',
      cursor: 'pointer',
      background: 'rgba(255, 255, 255, 0.1)',
      border: '1px solid rgba(255, 255, 255, 0.2)',
      color: 'rgba(255, 255, 255, 0.9)',
      fontSize: '1rem'
    },
    submitButtonDisabled: {
      background: 'rgba(255, 255, 255, 0.05)',
      border: '1px solid rgba(255, 255, 255, 0.1)',
      color: 'rgba(255, 255, 255, 0.5)',
      cursor: 'not-allowed'
    }
  };

  return (
    <section id="contact" style={styles.section}>
      <div style={styles.container}>
        <div style={styles.textCenter}>
          <h2 style={styles.title}>
            Get In Touch
          </h2>
          <div style={styles.titleLine}></div>
          <p style={styles.subtitle}>
            Have a project in mind or want to collaborate? Feel free to reach out!
          </p>
        </div>

        <div style={styles.gridContainer}>
          {/* Contact Information */}
          <div>
            <div style={{ ...styles.card, marginBottom: '2rem' }}>
              <h3 style={styles.cardTitle}>Contact Information</h3>
              <div style={styles.contactInfo}>
                <div style={styles.contactItem}>
                  <div style={styles.iconContainer}>
                    <FaEnvelope style={{ color: '#ffffff' }} />
                  </div>
                  <div>
                    <h4 style={styles.contactLabel}>Email</h4>
                    <a 
                      href="mailto:maneeshabalasooriya2002@gmail.com"
                      style={styles.contactValue}
                    >
                      maneeshabalasooriya2002@gmail.com
                    </a>
                  </div>
                </div>

                <div style={styles.contactItem}>
                  <div style={styles.iconContainer}>
                    <FaPhone style={{ color: '#ffffff' }} />
                  </div>
                  <div>
                    <h4 style={styles.contactLabel}>Phone</h4>
                    <a 
                      href="tel:+94782879933"
                      style={styles.contactValue}
                    >
                      +94 78 287 9933
                    </a>
                  </div>
                </div>

                <div style={styles.contactItem}>
                  <div style={styles.iconContainer}>
                    <FaMapMarkerAlt style={{ color: '#ffffff' }} />
                  </div>
                  <div>
                    <h4 style={styles.contactLabel}>Location</h4>
                    <p style={{ color: 'rgba(255, 255, 255, 0.8)' }}>Gampaha, Sri Lanka</p>
                  </div>
                </div>
              </div>
            </div>

            <div style={styles.card}>
              <h3 style={styles.cardTitle}>Quick Links</h3>
              <div style={styles.quickLinksGrid}>
                <a
                  href="https://linkedin.com/in/maneesha-balasooriya"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={styles.quickLink}
                  onMouseEnter={(e) => {
                    e.target.style.background = 'rgba(255, 255, 255, 0.1)';
                    e.target.style.border = '1px solid rgba(255, 255, 255, 0.3)';
                    e.target.style.color = '#ffffff';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.background = 'rgba(255, 255, 255, 0.05)';
                    e.target.style.border = '1px solid rgba(255, 255, 255, 0.1)';
                    e.target.style.color = 'rgba(255, 255, 255, 0.9)';
                  }}
                >
                  <div style={styles.quickLinkIcon}>👔</div>
                  <span>LinkedIn</span>
                </a>
                <a
                  href="https://github.com/Maneesha-Balasooriya"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={styles.quickLink}
                  onMouseEnter={(e) => {
                    e.target.style.background = 'rgba(255, 255, 255, 0.1)';
                    e.target.style.border = '1px solid rgba(255, 255, 255, 0.3)';
                    e.target.style.color = '#ffffff';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.background = 'rgba(255, 255, 255, 0.05)';
                    e.target.style.border = '1px solid rgba(255, 255, 255, 0.1)';
                    e.target.style.color = 'rgba(255, 255, 255, 0.9)';
                  }}
                >
                  <div style={styles.quickLinkIcon}>💻</div>
                  <span>GitHub</span>
                </a>
                <a
                  href="#projects"
                  style={styles.quickLink}
                  onMouseEnter={(e) => {
                    e.target.style.background = 'rgba(255, 255, 255, 0.1)';
                    e.target.style.border = '1px solid rgba(255, 255, 255, 0.3)';
                    e.target.style.color = '#ffffff';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.background = 'rgba(255, 255, 255, 0.05)';
                    e.target.style.border = '1px solid rgba(255, 255, 255, 0.1)';
                    e.target.style.color = 'rgba(255, 255, 255, 0.9)';
                  }}
                >
                  <div style={styles.quickLinkIcon}>🚀</div>
                  <span>Projects</span>
                </a>
                <a
                  href="#certifications"
                  style={styles.quickLink}
                  onMouseEnter={(e) => {
                    e.target.style.background = 'rgba(255, 255, 255, 0.1)';
                    e.target.style.border = '1px solid rgba(255, 255, 255, 0.3)';
                    e.target.style.color = '#ffffff';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.background = 'rgba(255, 255, 255, 0.05)';
                    e.target.style.border = '1px solid rgba(255, 255, 255, 0.1)';
                    e.target.style.color = 'rgba(255, 255, 255, 0.9)';
                  }}
                >
                  <div style={styles.quickLinkIcon}>🏆</div>
                  <span>Certificates</span>
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div style={styles.card}>
            <h3 style={styles.cardTitle}>Send Message</h3>
            
            {/* Status Message */}
            {status.message && (
              <div style={{
                ...styles.statusMessage,
                ...(status.type === 'success' ? styles.statusSuccess : styles.statusError)
              }}>
                {status.type === 'success' ? (
                  <>
                    <FaCheck style={{ marginRight: '0.75rem', color: '#4ade80' }} />
                    <span>{status.message}</span>
                  </>
                ) : (
                  <>
                    <FaExclamationTriangle style={{ marginRight: '0.75rem', color: '#ff6b6b' }} />
                    <span>{status.message}</span>
                  </>
                )}
              </div>
            )}

            <form ref={formRef} onSubmit={handleSubmit}>
              <div style={styles.formGrid}>
                <div>
                  <label style={styles.formLabel}>Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    style={styles.formInput}
                    placeholder="Your Name"
                    onFocus={(e) => {
                      e.target.style.background = 'rgba(255, 255, 255, 0.1)';
                      e.target.style.border = '1px solid rgba(255, 255, 255, 0.3)';
                    }}
                    onBlur={(e) => {
                      e.target.style.background = 'rgba(255, 255, 255, 0.05)';
                      e.target.style.border = '1px solid rgba(255, 255, 255, 0.2)';
                    }}
                  />
                </div>
                <div>
                  <label style={styles.formLabel}>Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    style={styles.formInput}
                    placeholder="your@email.com"
                    onFocus={(e) => {
                      e.target.style.background = 'rgba(255, 255, 255, 0.1)';
                      e.target.style.border = '1px solid rgba(255, 255, 255, 0.3)';
                    }}
                    onBlur={(e) => {
                      e.target.style.background = 'rgba(255, 255, 255, 0.05)';
                      e.target.style.border = '1px solid rgba(255, 255, 255, 0.2)';
                    }}
                  />
                </div>
              </div>

              <div style={{ marginBottom: '1rem' }}>
                <label style={styles.formLabel}>Subject</label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  style={styles.formInput}
                  placeholder="Message Subject"
                  onFocus={(e) => {
                    e.target.style.background = 'rgba(255, 255, 255, 0.1)';
                    e.target.style.border = '1px solid rgba(255, 255, 255, 0.3)';
                  }}
                  onBlur={(e) => {
                    e.target.style.background = 'rgba(255, 255, 255, 0.05)';
                    e.target.style.border = '1px solid rgba(255, 255, 255, 0.2)';
                  }}
                />
              </div>

              <div style={{ marginBottom: '1.5rem' }}>
                <label style={styles.formLabel}>Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="5"
                  style={styles.textarea}
                  placeholder="Your message here..."
                  onFocus={(e) => {
                    e.target.style.background = 'rgba(255, 255, 255, 0.1)';
                    e.target.style.border = '1px solid rgba(255, 255, 255, 0.3)';
                  }}
                  onBlur={(e) => {
                    e.target.style.background = 'rgba(255, 255, 255, 0.05)';
                    e.target.style.border = '1px solid rgba(255, 255, 255, 0.2)';
                  }}
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                style={{
                  ...styles.submitButton,
                  ...(isSubmitting && styles.submitButtonDisabled)
                }}
                onMouseEnter={(e) => {
                  if (!isSubmitting) {
                    e.target.style.background = 'rgba(255, 255, 255, 0.15)';
                    e.target.style.border = '1px solid rgba(255, 255, 255, 0.3)';
                    e.target.style.color = '#ffffff';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isSubmitting) {
                    e.target.style.background = 'rgba(255, 255, 255, 0.1)';
                    e.target.style.border = '1px solid rgba(255, 255, 255, 0.2)';
                    e.target.style.color = 'rgba(255, 255, 255, 0.9)';
                  }
                }}
              >
                {isSubmitting ? (
                  <>
                    <span style={{ 
                      animation: 'spin 1s linear infinite', 
                      marginRight: '0.75rem',
                      display: 'inline-block'
                    }}>⟳</span>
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

      <style jsx>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </section>
  );
};

export default Contact;