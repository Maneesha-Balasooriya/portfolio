import React from 'react';
import { 
  FaHeart, 
  FaArrowUp, 
  FaLinkedin, 
  FaGithub, 
  FaEnvelope,
  FaCode,
  FaCoffee
} from 'react-icons/fa';
import { SiReact } from 'react-icons/si';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const styles = {
    footer: {
      position: 'relative',
      overflow: 'hidden',
      background: 'linear-gradient(180deg, #0a0a0a 0%, #1a1a2e 100%)',
      borderTop: '1px solid rgba(139, 92, 246, 0.2)'
    },
    bgEffect: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: `radial-gradient(circle at 20% 80%, rgba(139, 92, 246, 0.1) 0%, transparent 50%),
                   radial-gradient(circle at 80% 20%, rgba(59, 130, 246, 0.1) 0%, transparent 50%)`,
      zIndex: 1
    },
    container: {
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '60px 20px 30px',
      position: 'relative',
      zIndex: 2
    },
    mainContent: {
      display: 'grid',
      gridTemplateColumns: '1fr',
      gap: '40px',
      marginBottom: '40px'
    },
    brandSection: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      textAlign: 'center'
    },
    logoContainer: {
      display: 'flex',
      alignItems: 'center',
      gap: '15px',
      marginBottom: '20px'
    },
    logoIcon: {
      width: '50px',
      height: '50px',
      borderRadius: '15px',
      background: 'linear-gradient(45deg, #8b5cf6, #3b82f6)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'white',
      fontSize: '22px',
      boxShadow: '0 10px 20px rgba(139, 92, 246, 0.3)',
      animation: 'pulseLogo 3s ease-in-out infinite'
    },
    brandText: {
      fontSize: '28px',
      fontWeight: '800',
      background: 'linear-gradient(45deg, #fff, #8b5cf6)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      backgroundClip: 'text',
      marginBottom: '5px'
    },
    tagline: {
      fontSize: '14px',
      color: 'rgba(255, 255, 255, 0.6)',
      maxWidth: '400px',
      lineHeight: '1.6'
    },
    linksSection: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
      gap: '30px'
    },
    linksColumn: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      textAlign: 'center'
    },
    columnTitle: {
      fontSize: '18px',
      fontWeight: '600',
      color: 'white',
      marginBottom: '20px',
      position: 'relative',
      paddingBottom: '10px'
    },
    columnTitleUnderline: {
      position: 'absolute',
      bottom: 0,
      left: '50%',
      transform: 'translateX(-50%)',
      width: '40px',
      height: '3px',
      background: 'linear-gradient(to right, #8b5cf6, #3b82f6)',
      borderRadius: '2px'
    },
    footerLinks: {
      display: 'flex',
      flexDirection: 'column',
      gap: '12px'
    },
    footerLink: {
      color: 'rgba(255, 255, 255, 0.6)',
      textDecoration: 'none',
      fontSize: '14px',
      transition: 'all 0.3s ease',
      padding: '5px 0',
      position: 'relative'
    },
    linkHoverEffect: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      width: '0',
      height: '1px',
      background: 'linear-gradient(to right, #8b5cf6, #3b82f6)',
      transition: 'width 0.3s ease'
    },
    socialLinks: {
      display: 'flex',
      justifyContent: 'center',
      gap: '15px',
      marginTop: '20px'
    },
    socialLink: {
      width: '45px',
      height: '45px',
      borderRadius: '12px',
      background: 'rgba(255, 255, 255, 0.05)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'white',
      textDecoration: 'none',
      fontSize: '18px',
      transition: 'all 0.3s ease',
      border: '1px solid rgba(139, 92, 246, 0.1)',
      backdropFilter: 'blur(10px)'
    },
    bottomSection: {
      borderTop: '1px solid rgba(255, 255, 255, 0.1)',
      paddingTop: '30px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: '20px'
    },
    scrollTopButton: {
      width: '50px',
      height: '50px',
      borderRadius: '50%',
      background: 'linear-gradient(45deg, #8b5cf6, #3b82f6)',
      border: 'none',
      color: 'white',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '20px',
      transition: 'all 0.3s ease',
      boxShadow: '0 10px 20px rgba(139, 92, 246, 0.3)',
      position: 'relative',
      overflow: 'hidden'
    },
    buttonGlow: {
      position: 'absolute',
      top: '50%',
      left: '50%',
      transform: 'translate(-50%, -50%)',
      width: '0',
      height: '0',
      borderRadius: '50%',
      background: 'radial-gradient(circle, rgba(255, 255, 255, 0.3) 0%, transparent 70%)',
      transition: 'all 0.3s ease'
    },
    copyright: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: '10px'
    },
    copyrightText: {
      color: 'rgba(255, 255, 255, 0.6)',
      fontSize: '14px',
      textAlign: 'center'
    },
    madeWith: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      color: 'rgba(255, 255, 255, 0.6)',
      fontSize: '14px'
    },
    techStack: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      marginLeft: '10px'
    },
    reactIcon: {
      color: '#61DAFB',
      animation: 'spin 4s linear infinite'
    },
    heartIcon: {
      color: '#ef4444',
      animation: 'pulse 2s ease-in-out infinite'
    },
    coffeeIcon: {
      color: '#d97706',
      marginLeft: '5px'
    }
  };

  // Quick links data
  const quickLinks = [
    { name: 'Home', href: '#hero' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Contact', href: '#contact' }
  ];

  // Contact info
  const contactInfo = [
    { icon: <FaEnvelope />, text: 'maneeshabalasooriya2002@gmail.com' },
    { text: '+94 78 287 9933' },
    { text: 'Gampaha, Sri Lanka' }
  ];

  // Social links
  const socialLinks = [
    { icon: <FaLinkedin />, href: 'https://linkedin.com/in/maneesha-balasooriya', color: '#0A66C2' },
    { icon: <FaGithub />, href: 'https://github.com/Maneesha-Balasooriya', color: '#333' },
    { icon: <FaEnvelope />, href: 'mailto:maneeshabalasooriya2002@gmail.com', color: '#EA4335' }
  ];

  return (
    <footer style={styles.footer}>
      {/* Background Effect */}
      <div style={styles.bgEffect}></div>
      
      <div style={styles.container}>
        {/* Main Content */}
        <div style={styles.mainContent}>
          {/* Brand Section */}
          <div style={styles.brandSection}>
            <div style={styles.logoContainer}>
              <div style={styles.logoIcon}>
                <FaCode />
              </div>
              <div>
                <h2 style={styles.brandText}>Maneesha Balasooriya</h2>
                <p style={styles.tagline}>
                  Passionate Software Engineering Undergraduate creating innovative digital solutions
                </p>
              </div>
            </div>
          </div>

          {/* Links Section */}
          <div style={styles.linksSection}>
            {/* Quick Links */}
            <div style={styles.linksColumn}>
              <h3 style={styles.columnTitle}>
                Quick Links
                <div style={styles.columnTitleUnderline}></div>
              </h3>
              <div style={styles.footerLinks}>
                {quickLinks.map((link, index) => (
                  <a
                    key={index}
                    href={link.href}
                    style={styles.footerLink}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = 'white';
                      e.currentTarget.style.transform = 'translateX(5px)';
                      e.currentTarget.querySelector('.link-hover').style.width = '100%';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = 'rgba(255, 255, 255, 0.6)';
                      e.currentTarget.style.transform = 'translateX(0)';
                      e.currentTarget.querySelector('.link-hover').style.width = '0';
                    }}
                  >
                    {link.name}
                    <span className="link-hover" style={styles.linkHoverEffect}></span>
                  </a>
                ))}
              </div>
            </div>

            {/* Contact Info */}
            <div style={styles.linksColumn}>
              <h3 style={styles.columnTitle}>
                Contact Info
                <div style={styles.columnTitleUnderline}></div>
              </h3>
              <div style={styles.footerLinks}>
                {contactInfo.map((info, index) => (
                  <div
                    key={index}
                    style={{
                      ...styles.footerLink,
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      justifyContent: 'center'
                    }}
                  >
                    {info.icon && <span style={{ color: '#8b5cf6' }}>{info.icon}</span>}
                    <span>{info.text}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Connect With Me */}
            <div style={styles.linksColumn}>
              <h3 style={styles.columnTitle}>
                Connect With Me
                <div style={styles.columnTitleUnderline}></div>
              </h3>
              <p style={{ color: 'rgba(255, 255, 255, 0.6)', fontSize: '14px', marginBottom: '15px' }}>
                Let's build something amazing together
              </p>
              <div style={styles.socialLinks}>
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={styles.socialLink}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = `rgba(${parseInt(social.color.slice(1, 3), 16)}, ${parseInt(social.color.slice(3, 5), 16)}, ${parseInt(social.color.slice(5, 7), 16)}, 0.2)`;
                      e.currentTarget.style.transform = 'translateY(-5px)';
                      e.currentTarget.style.border = `1px solid ${social.color}40`;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.border = '1px solid rgba(139, 92, 246, 0.1)';
                    }}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div style={styles.bottomSection}>
          {/* Scroll to Top Button */}
          <button
            onClick={scrollToTop}
            style={styles.scrollTopButton}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-5px) scale(1.1)';
              e.currentTarget.style.boxShadow = '0 15px 30px rgba(139, 92, 246, 0.4)';
              e.currentTarget.querySelector('.button-glow').style.width = '100%';
              e.currentTarget.querySelector('.button-glow').style.height = '100%';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0) scale(1)';
              e.currentTarget.style.boxShadow = '0 10px 20px rgba(139, 92, 246, 0.3)';
              e.currentTarget.querySelector('.button-glow').style.width = '0';
              e.currentTarget.querySelector('.button-glow').style.height = '0';
            }}
          >
            <div className="button-glow" style={styles.buttonGlow}></div>
            <FaArrowUp />
          </button>

          {/* Copyright & Made With */}
          <div style={styles.copyright}>
            <p style={styles.copyrightText}>
              © {new Date().getFullYear()} Maneesha Balasooriya. All rights reserved.
            </p>
            <div style={styles.madeWith}>
              <span>Made with</span>
              <FaHeart style={styles.heartIcon} />
              <span>and</span>
              <FaCoffee style={styles.coffeeIcon} />
              <span>using</span>
              <div style={styles.techStack}>
                <SiReact style={styles.reactIcon} />
                <span>React</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* CSS Animations */}
      <style>
        {`
          @keyframes pulse {
            0%, 100% { 
              transform: scale(1); 
              opacity: 1;
            }
            50% { 
              transform: scale(1.1); 
              opacity: 0.8;
            }
          }
          
          @keyframes pulseLogo {
            0%, 100% { 
              transform: scale(1); 
              box-shadow: 0 10px 20px rgba(139, 92, 246, 0.3);
            }
            50% { 
              transform: scale(1.05); 
              box-shadow: 0 15px 30px rgba(139, 92, 246, 0.5);
            }
          }
          
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
          
          /* Responsive Styles */
          @media (min-width: 768px) {
            .footer-main {
              grid-template-columns: 1fr 2fr !important;
            }
            .footer-brand {
              align-items: flex-start !important;
              text-align: left !important;
            }
            .footer-links-column {
              align-items: flex-start !important;
              text-align: left !important;
            }
            .footer-social-links {
              justify-content: flex-start !important;
            }
            .footer-contact-item {
              justify-content: flex-start !important;
            }
            .footer-column-title-underline {
              left: 0 !important;
              transform: none !important;
            }
          }
          
          @media (min-width: 1024px) {
            .footer-links-section {
              grid-template-columns: repeat(3, 1fr) !important;
            }
          }
        `}
      </style>
    </footer>
  );
};

export default Footer;