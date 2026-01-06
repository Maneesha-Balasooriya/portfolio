import React from 'react';
import { FaGithub, FaLinkedin, FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';

const Hero = () => {
  const styles = {
    hero: {
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      position: 'relative',
      overflow: 'hidden',
      background: 'linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)'
    },
    heroBg: {
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      zIndex: -1
    },
    bgEffect1: {
      position: 'absolute',
      top: '20%',
      left: '20%',
      width: '300px',
      height: '300px',
      background: 'radial-gradient(circle, rgba(139, 92, 246, 0.2) 0%, transparent 70%)',
      borderRadius: '50%',
      animation: 'float 6s ease-in-out infinite'
    },
    bgEffect2: {
      position: 'absolute',
      bottom: '20%',
      right: '20%',
      width: '400px',
      height: '400px',
      background: 'radial-gradient(circle, rgba(59, 130, 246, 0.2) 0%, transparent 70%)',
      borderRadius: '50%',
      animation: 'float 8s ease-in-out infinite 2s'
    },
    container: {
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '0px 100px 100px 100px', // Increased from 20px to 60px
      width: '100%'
    },
    heroContent: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '60px',
      alignItems: 'center'
    },
    heroText: {
      zIndex: 1
    },
    animateFadeIn: {
      animation: 'fadeIn 1s ease-out forwards'
    },
    mainTitle: {
      fontSize: '64px',
      fontWeight: '700',
      lineHeight: '1.2',
      marginBottom: '20px'
    },
    gradientText: {
      background: 'linear-gradient(45deg, #8b5cf6, #3b82f6, #ec4899)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      backgroundClip: 'text'
    },
    subtitle: {
      fontSize: '32px',
      color: '#8b5cf6',
      marginBottom: '30px'
    },
    description: {
      fontSize: '18px',
      color: 'rgba(255, 255, 255, 0.8)',
      marginBottom: '40px',
      maxWidth: '600px',
      lineHeight: '1.6'
    },
    contactInfo: {
      display: 'flex',
      flexDirection: 'column',
      gap: '16px',
      marginBottom: '32px'
    },
    contactItem: {
      display: 'flex',
      alignItems: 'center',
      gap: '15px',
      fontSize: '16px'
    },
    contactIcon: {
      width: '40px',
      height: '40px',
      borderRadius: '50%',
      background: 'rgba(139, 92, 246, 0.2)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: '#8b5cf6'
    },
    socialLinks: {
      display: 'flex',
      gap: '20px',
      marginBottom: '32px'
    },
    socialLink: {
      width: '50px',
      height: '50px',
      borderRadius: '50%',
      background: 'rgba(255, 255, 255, 0.1)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'white',
      textDecoration: 'none',
      fontSize: '20px',
      transition: 'all 0.3s ease'
    },
    buttonContainer: {
      display: 'flex',
      gap: '20px',
      flexWrap: 'wrap'
    },
    btn: {
      padding: '12px 32px',
      borderRadius: '50px',
      fontWeight: '600',
      textDecoration: 'none',
      display: 'inline-block',
      transition: 'all 0.3s ease',
      border: 'none',
      cursor: 'pointer',
      fontSize: '16px'
    },
    btnPrimary: {
      background: 'linear-gradient(45deg, #8b5cf6, #3b82f6)',
      color: 'white'
    },
    btnOutline: {
      background: 'transparent',
      border: '2px solid #8b5cf6',
      color: '#8b5cf6'
    },
    heroImage: {
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center'
    },
    profileContainer: {
      position: 'relative',
      width: '400px',
      height: '400px'
    },
    profileGlow: {
      position: 'absolute',
      inset: 0,
      borderRadius: '50%',
      background: 'linear-gradient(45deg, #8b5cf6, #3b82f6, #ec4899)',
      animation: 'glow 3s ease-in-out infinite'
    },
    profileImage: {
      position: 'absolute',
      top: '20px',
      left: '20px',
      width: 'calc(100% - 40px)',
      height: 'calc(100% - 40px)',
      borderRadius: '50%',
      background: 'rgba(15, 12, 41, 0.9)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      overflow: 'hidden'
    },
    photoContainer: {
      width: '100%',
      height: '100%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    },
    photo: {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      borderRadius: '50%'
    },
    techBadges: {
      display: 'flex',
      flexWrap: 'wrap',
      justifyContent: 'center',
      gap: '12px',
      marginTop: '32px'
    },
    techBadge: {
      padding: '8px 16px',
      borderRadius: '20px',
      fontSize: '14px',
      background: 'rgba(139, 92, 246, 0.2)'
    },
    scrollIndicator: {
      position: 'absolute',
      bottom: '32px',
      left: '50%',
      transform: 'translateX(-50%)',
      animation: 'bounce 2s infinite'
    },
    scrollCircle: {
      width: '24px',
      height: '40px',
      border: '2px solid #8b5cf6',
      borderRadius: '12px',
      display: 'flex',
      justifyContent: 'center'
    },
    scrollDot: {
      width: '4px',
      height: '8px',
      backgroundColor: '#8b5cf6',
      borderRadius: '2px',
      marginTop: '8px',
      animation: 'scrollPulse 2s infinite'
    },
    // Responsive styles
    mobileContainer: {
      padding: '0 30px' // Increased from 16px to 30px for mobile
    },
    mobileGrid: {
      gridTemplateColumns: '1fr'
    },
    mobileTitle: {
      fontSize: '48px'
    },
    mobileSubtitle: {
      fontSize: '24px'
    },
    mobileProfile: {
      width: '300px',
      height: '300px'
    }
  };

  return (
    <section id="hero" style={styles.hero}>
      <div style={styles.heroBg}>
        <div style={styles.bgEffect1}></div>
        <div style={styles.bgEffect2}></div>
      </div>
      
      <div style={styles.container}>
        <div style={styles.heroContent}>
          {/* Left Column - Text */}
          <div style={styles.heroText}>
            <div style={styles.animateFadeIn}>
              <div style={{
                display: 'inline-block',
                padding: '8px 16px',
                borderRadius: '20px',
                background: 'linear-gradient(45deg, rgba(139, 92, 246, 0.2), rgba(59, 130, 246, 0.2))',
                marginBottom: '24px'
              }}>
                <br /><br /><br /><br /><br />
                <span style={{ fontSize: '14px', fontWeight: '600' }}>👋 Hello, I'm</span>
              </div>
              
              <h1 style={styles.mainTitle}>
                <span>Maneesha</span>
                <br />
                <span style={styles.gradientText}>Balasooriya</span>
              </h1>
              
              <div style={{
                overflow: 'hidden',
                borderRight: '0.15em solid #8b5cf6',
                whiteSpace: 'nowrap',
                animation: 'typing 3.5s steps(40, end), blink-caret 0.75s step-end infinite',
                marginBottom: '24px'
              }}>
                <h2 style={styles.subtitle}>Software Engineering Undergraduate</h2>
              </div>
              
              <p style={styles.description}>
                Passionate about creating innovative solutions through code. 
                Currently pursuing BSc (Hons) in Software Engineering with a 
                strong focus on modern web technologies and full-stack development and specialy frontend development.
              </p>
              
              {/* Contact Info */}
              <div style={styles.contactInfo}>
                <div style={styles.contactItem}>
                  <div style={styles.contactIcon}>
                    <FaEnvelope />
                  </div>
                  <span>maneeshabalasooriya2002@gmail.com</span>
                </div>
                <div style={styles.contactItem}>
                  <div style={styles.contactIcon}>
                    <FaPhone />
                  </div>
                  <span>+94 78 287 9933</span>
                </div>
                <div style={styles.contactItem}>
                  <div style={styles.contactIcon}>
                    <FaMapMarkerAlt />
                  </div>
                  <span>Gampaha, Sri Lanka</span>
                </div>
              </div>
              
              {/* Social Links */}
              <div style={styles.socialLinks}>
                <a
                  href="https://linkedin.com/in/maneesha-balasooriya"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={styles.socialLink}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'rgba(59, 130, 246, 0.2)';
                    e.currentTarget.style.transform = 'scale(1.1)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
                    e.currentTarget.style.transform = 'scale(1)';
                  }}
                >
                  <FaLinkedin />
                </a>
                <a
                  href="https://github.com/Maneesha-Balasooriya"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={styles.socialLink}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'rgba(107, 114, 128, 0.2)';
                    e.currentTarget.style.transform = 'scale(1.1)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
                    e.currentTarget.style.transform = 'scale(1)';
                  }}
                >
                  <FaGithub />
                </a>
              </div>
              
              {/* CTA Buttons */}
              <div style={styles.buttonContainer}>
                <a
                  href="#contact"
                  style={{ ...styles.btn, ...styles.btnPrimary }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-3px)';
                    e.currentTarget.style.boxShadow = '0 10px 20px rgba(139, 92, 246, 0.3)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                >
                  Get In Touch
                </a>
                <a
                  href="#projects"
                  style={{ ...styles.btn, ...styles.btnOutline }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'rgba(139, 92, 246, 0.1)';
                    e.currentTarget.style.transform = 'translateY(-3px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'transparent';
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}
                >
                  View Projects
                </a>
              </div><br /><br />
            </div>
          </div>
          
          {/* Right Column - Photo */}
          <div style={styles.heroImage}>
            <div style={styles.profileContainer}>
              <div style={styles.profileGlow}></div>
              <div style={styles.profileImage}>
                <div style={styles.photoContainer}>
                  <img 
                    src="images/photo.png" 
                    alt="Maneesha Balasooriya" 
                    style={styles.photo}
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.parentElement.innerHTML = `
                        <div style="
                          width: 100%;
                          height: 100%;
                          background: linear-gradient(45deg, #1e293b, #334155);
                          display: flex;
                          align-items: center;
                          justify-content: center;
                          color: white;
                          font-size: 4rem;
                          border-radius: 50%;
                        ">
                          👨‍💻
                        </div>
                      `;
                    }}
                  />
                </div>
              </div>
              
              {/* Floating Elements */}
              <div style={{
                position: 'absolute',
                top: '-16px',
                right: '-16px',
                width: '64px',
                height: '64px',
                borderRadius: '50%',
                background: 'rgba(139, 92, 246, 0.3)',
                animation: 'float 6s ease-in-out infinite'
              }}></div>
              <div style={{
                position: 'absolute',
                bottom: '-16px',
                left: '-16px',
                width: '80px',
                height: '80px',
                borderRadius: '50%',
                background: 'rgba(59, 130, 246, 0.3)',
                animation: 'float 8s ease-in-out infinite 1s'
              }}></div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Tech Stack Badges */}
      <div style={styles.techBadges}>
        <span style={styles.techBadge}>Java</span>
        <span style={styles.techBadge}>React.js</span>
        <span style={styles.techBadge}>Python</span>
        <span style={styles.techBadge}>Django</span>
        <span style={styles.techBadge}>C#</span>
      </div>
      
      {/* Scroll Indicator */}
      <div style={styles.scrollIndicator}>
        <div style={styles.scrollCircle}>
          <div style={styles.scrollDot}></div>
        </div>
      </div>
      
      {/* Add CSS Animations */}
      <style>
        {`
          @keyframes fadeIn {
            from {
              opacity: 0;
              transform: translateY(20px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
          
          @keyframes float {
            0%, 100% {
              transform: translateY(0);
            }
            50% {
              transform: translateY(-20px);
            }
          }
          
          @keyframes glow {
            0%, 100% {
              box-shadow: 0 0 20px rgba(139, 92, 246, 0.5);
            }
            50% {
              box-shadow: 0 0 40px rgba(139, 92, 246, 0.8);
            }
          }
          
          @keyframes typing {
            from {
              width: 0;
            }
            to {
              width: 100%;
            }
          }
          
          @keyframes blink-caret {
            from, to {
              border-color: transparent;
            }
            50% {
              border-color: #8b5cf6;
            }
          }
          
          @keyframes bounce {
            0%, 100% {
              transform: translateX(-50%) translateY(0);
            }
            50% {
              transform: translateX(-50%) translateY(-10px);
            }
          }
          
          @keyframes scrollPulse {
            0%, 100% {
              opacity: 1;
            }
            50% {
              opacity: 0.5;
            }
          }
          
          /* Responsive Styles */
          @media (max-width: 1024px) {
            .hero-content {
              grid-template-columns: 1fr;
              text-align: center;
              gap: 40px;
            }
            
            .container {
              padding: 0 100px; /* Increased padding for tablet */
            }
            
            .main-title {
              font-size: 48px;
            }
            
            .subtitle {
              font-size: 24px;
            }
            
            .profile-container {
              width: 300px;
              height: 300px;
              margin: 0 auto;
            }
            
            .contact-info {
              align-items: center;
            }
            
            .social-links {
              justify-content: center;
            }
            
            .button-container {
              justify-content: center;
            }
          }
          
          @media (max-width: 768px) {
            .container {
              padding: 0 30px; /* Matches mobileContainer style */
            }
            
            .main-title {
              font-size: 36px;
            }
            
            .subtitle {
              font-size: 20px;
            }
            
            .description {
              font-size: 16px;
            }
            
            .profile-container {
              width: 250px;
              height: 250px;
            }
            
            .tech-badges {
              gap: 8px;
            }
            
            .tech-badge {
              padding: 6px 12px;
              font-size: 12px;
            }
          }
          
          @media (max-width: 480px) {
            .container {
              padding: 0 20px; /* Slightly less padding on very small screens */
            }
            
            .main-title {
              font-size: 32px;
            }
            
            .subtitle {
              font-size: 18px;
            }
            
            .button-container {
              flex-direction: column;
              align-items: center;
            }
            
            .btn {
              width: 100%;
              text-align: center;
            }
          }
        `}
      </style>
    </section>
  );
};

export default Hero;