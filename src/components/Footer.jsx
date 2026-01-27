import React from 'react';
import { 
  FaHeart, 
  FaArrowUp, 
  FaLinkedin, 
  FaGithub, 
  FaEnvelope,
  FaCode,
  FaCoffee,
  FaHome,
  FaUser,
  FaTools,
  FaProjectDiagram,
  FaBriefcase,
  FaPhoneAlt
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
      borderTop: '1px solid rgba(255, 255, 255, 0.1)'
    },
    bgEffect: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: `radial-gradient(circle at 20% 80%, rgba(255, 255, 255, 0.03) 0%, transparent 50%),
                   radial-gradient(circle at 80% 20%, rgba(255, 255, 255, 0.03) 0%, transparent 50%)`,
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
      gap: '50px',
      marginBottom: '50px'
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
      marginBottom: '25px'
    },
    logoIcon: {
      width: '60px',
      height: '60px',
      borderRadius: '20px',
      background: 'rgba(255, 255, 255, 0.1)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: '#ffffff',
      fontSize: '24px',
      boxShadow: '0 15px 30px rgba(255, 255, 255, 0.1)',
      animation: 'pulseLogo 3s ease-in-out infinite',
      border: '1px solid rgba(255, 255, 255, 0.2)',
      backdropFilter: 'blur(10px)'
    },
    brandText: {
      fontSize: '32px',
      fontWeight: '800',
      color: '#ffffff',
      marginBottom: '10px',
      textShadow: '0 2px 10px rgba(255, 255, 255, 0.3)'
    },
    tagline: {
      fontSize: '16px',
      color: 'rgba(255, 255, 255, 0.7)',
      maxWidth: '500px',
      lineHeight: '1.6',
      padding: '0 20px'
    },
    linksSection: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
      gap: '40px'
    },
    linksColumn: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      textAlign: 'center'
    },
    columnTitle: {
      fontSize: '20px',
      fontWeight: '600',
      color: '#ffffff',
      marginBottom: '25px',
      position: 'relative',
      paddingBottom: '12px',
      textShadow: '0 2px 4px rgba(255, 255, 255, 0.2)'
    },
    columnTitleUnderline: {
      position: 'absolute',
      bottom: 0,
      left: '50%',
      transform: 'translateX(-50%)',
      width: '60px',
      height: '4px',
      background: 'linear-gradient(to right, #ffffff, #cccccc)',
      borderRadius: '2px'
    },
    footerLinks: {
      display: 'flex',
      flexDirection: 'column',
      gap: '15px'
    },
    footerLink: {
      color: 'rgba(255, 255, 255, 0.7)',
      textDecoration: 'none',
      fontSize: '15px',
      transition: 'all 0.3s ease',
      padding: '8px 0',
      position: 'relative',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '10px'
    },
    linkHoverEffect: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      width: '0',
      height: '2px',
      background: 'linear-gradient(to right, #ffffff, #cccccc)',
      transition: 'width 0.3s ease'
    },
    socialLinks: {
      display: 'flex',
      justifyContent: 'center',
      gap: '15px',
      marginTop: '25px',
      flexWrap: 'wrap'
    },
    socialLink: {
      width: '50px',
      height: '50px',
      borderRadius: '15px',
      background: 'rgba(255, 255, 255, 0.05)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'rgba(255, 255, 255, 0.9)',
      textDecoration: 'none',
      fontSize: '20px',
      transition: 'all 0.3s ease',
      border: '1px solid rgba(255, 255, 255, 0.1)',
      backdropFilter: 'blur(10px)'
    },
    bottomSection: {
      borderTop: '1px solid rgba(255, 255, 255, 0.1)',
      paddingTop: '40px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: '30px'
    },
    scrollTopButton: {
      width: '60px',
      height: '60px',
      borderRadius: '50%',
      background: 'rgba(255, 255, 255, 0.1)',
      border: '1px solid rgba(255, 255, 255, 0.2)',
      color: 'rgba(255, 255, 255, 0.9)',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '22px',
      transition: 'all 0.4s ease',
      boxShadow: '0 15px 30px rgba(255, 255, 255, 0.1)',
      position: 'relative',
      overflow: 'hidden',
      backdropFilter: 'blur(10px)'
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
      transition: 'all 0.4s ease'
    },
    copyright: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: '15px'
    },
    copyrightText: {
      color: 'rgba(255, 255, 255, 0.6)',
      fontSize: '14px',
      textAlign: 'center'
    },
    madeWith: {
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      color: 'rgba(255, 255, 255, 0.6)',
      fontSize: '15px',
      flexWrap: 'wrap',
      justifyContent: 'center'
    },
    techStack: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      marginLeft: '10px'
    },
    reactIcon: {
      color: '#61DAFB',
      animation: 'spin 8s linear infinite'
    },
    heartIcon: {
      color: '#ff6b6b',
      animation: 'pulse 2s ease-in-out infinite'
    },
    coffeeIcon: {
      color: '#d4a574',
      marginLeft: '5px'
    }
  };

  // Quick links with icons
  const quickLinks = [
    { name: 'Home', href: '#hero', icon: <FaHome /> },
    { name: 'About', href: '#about', icon: <FaUser /> },
    { name: 'Skills', href: '#skills', icon: <FaTools /> },
    { name: 'Projects', href: '#projects', icon: <FaProjectDiagram /> },
    { name: 'Education', href: '#education', icon: <FaBriefcase /> },
    { name: 'Contact', href: '#contact', icon: <FaPhoneAlt /> }
  ];

  // Contact info
  const contactInfo = [
    { icon: <FaEnvelope />, text: 'maneeshabalasooriya2002@gmail.com' },
    { icon: <FaPhoneAlt />, text: '+94 78 287 9933' },
    { icon: <FaBriefcase />, text: 'Gampaha, Sri Lanka' }
  ];

  // Social links
  const socialLinks = [
    { 
      icon: <FaLinkedin />, 
      href: 'https://linkedin.com/in/maneesha-balasooriya', 
      name: 'LinkedIn' 
    },
    { 
      icon: <FaGithub />, 
      href: 'https://github.com/Maneesha-Balasooriya', 
      name: 'GitHub' 
    },
    { 
      icon: <FaEnvelope />, 
      href: 'mailto:maneeshabalasooriya2002@gmail.com', 
      name: 'Email' 
    }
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
                Navigation
                <div style={styles.columnTitleUnderline}></div>
              </h3>
              <div style={styles.footerLinks}>
                {quickLinks.map((link, index) => (
                  <a
                    key={index}
                    href={link.href}
                    style={styles.footerLink}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = '#ffffff';
                      e.currentTarget.style.transform = 'translateX(8px)';
                      e.currentTarget.querySelector('.link-hover').style.width = '100%';
                      e.currentTarget.querySelector('.link-icon').style.color = '#ffffff';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = 'rgba(255, 255, 255, 0.7)';
                      e.currentTarget.style.transform = 'translateX(0)';
                      e.currentTarget.querySelector('.link-hover').style.width = '0';
                      e.currentTarget.querySelector('.link-icon').style.color = 'rgba(255, 255, 255, 0.7)';
                    }}
                  >
                    <span className="link-icon" style={{ color: 'rgba(255, 255, 255, 0.7)', transition: 'color 0.3s ease' }}>
                      {link.icon}
                    </span>
                    {link.name}
                    <span className="link-hover" style={styles.linkHoverEffect}></span>
                  </a>
                ))}
              </div>
            </div>

            {/* Contact Info */}
            <div style={styles.linksColumn}>
              <h3 style={styles.columnTitle}>
                Get In Touch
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
                      gap: '15px',
                      justifyContent: 'center',
                      cursor: 'default'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = '#ffffff';
                      e.currentTarget.querySelector('.contact-icon').style.color = '#ffffff';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = 'rgba(255, 255, 255, 0.7)';
                      e.currentTarget.querySelector('.contact-icon').style.color = 'rgba(255, 255, 255, 0.7)';
                    }}
                  >
                    <span className="contact-icon" style={{ color: 'rgba(255, 255, 255, 0.7)', transition: 'color 0.3s ease' }}>
                      {info.icon}
                    </span>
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
              <p style={{ 
                color: 'rgba(255, 255, 255, 0.7)', 
                fontSize: '15px', 
                marginBottom: '25px',
                lineHeight: '1.6'
              }}>
                Let's collaborate and build something amazing together
              </p>
              <div style={styles.socialLinks}>
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={styles.socialLink}
                    title={social.name}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = 'rgba(255, 255, 255, 0.15)';
                      e.currentTarget.style.transform = 'translateY(-8px) rotate(5deg)';
                      e.currentTarget.style.color = '#ffffff';
                      e.currentTarget.style.border = '1px solid rgba(255, 255, 255, 0.3)';
                      e.currentTarget.style.boxShadow = '0 20px 40px rgba(255, 255, 255, 0.2)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
                      e.currentTarget.style.transform = 'translateY(0) rotate(0deg)';
                      e.currentTarget.style.color = 'rgba(255, 255, 255, 0.9)';
                      e.currentTarget.style.border = '1px solid rgba(255, 255, 255, 0.1)';
                      e.currentTarget.style.boxShadow = 'none';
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
              e.currentTarget.style.transform = 'translateY(-8px) scale(1.15)';
              e.currentTarget.style.boxShadow = '0 25px 50px rgba(255, 255, 255, 0.2)';
              e.currentTarget.style.border = '1px solid rgba(255, 255, 255, 0.3)';
              e.currentTarget.style.color = '#ffffff';
              e.currentTarget.querySelector('.button-glow').style.width = '100%';
              e.currentTarget.querySelector('.button-glow').style.height = '100%';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0) scale(1)';
              e.currentTarget.style.boxShadow = '0 15px 30px rgba(255, 255, 255, 0.1)';
              e.currentTarget.style.border = '1px solid rgba(255, 255, 255, 0.2)';
              e.currentTarget.style.color = 'rgba(255, 255, 255, 0.9)';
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
              transform: scale(1.2); 
              opacity: 0.8;
            }
          }
          
          @keyframes pulseLogo {
            0%, 100% { 
              transform: scale(1); 
              box-shadow: 0 15px 30px rgba(255, 255, 255, 0.1);
            }
            50% { 
              transform: scale(1.08); 
              box-shadow: 0 25px 50px rgba(255, 255, 255, 0.2);
            }
          }
          
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
          
          /* Responsive Styles */
          @media (max-width: 768px) {
            .footer-links-section {
              grid-template-columns: 1fr !important;
              gap: 30px !important;
            }
            
            .footer-logo-container {
              flex-direction: column !important;
              text-align: center !important;
            }
            
            .footer-brand-text {
              font-size: 28px !important;
            }
            
            .footer-tagline {
              font-size: 14px !important;
              padding: 0 10px !important;
            }
          }
          
          @media (min-width: 768px) and (max-width: 1024px) {
            .footer-links-section {
              grid-template-columns: repeat(2, 1fr) !important;
            }
          }
        `}
      </style>
    </footer>
  );
};

export default Footer;