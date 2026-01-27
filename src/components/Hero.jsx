import React, { useState, useEffect } from 'react';
import { FaGithub, FaLinkedin, FaEnvelope, FaPhone, FaMapMarkerAlt, FaChevronRight } from 'react-icons/fa';

const Hero = () => {
  const jobTitles = [
    "Fullstack Developer",
    "Web Developer", 
    "Frontend Developer",
    "UI/UX Designer",
    "Database Administrator"
  ];
  
  const [currentJobIndex, setCurrentJobIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(150);

  useEffect(() => {
    const timer = setTimeout(() => {
      const currentJob = jobTitles[currentJobIndex];
      
      if (!isDeleting && currentText === currentJob) {
        setTimeout(() => setIsDeleting(true), 1500);
        return;
      }
      
      if (isDeleting && currentText === '') {
        setIsDeleting(false);
        setCurrentJobIndex((prev) => (prev + 1) % jobTitles.length);
        setTypingSpeed(150);
        return;
      }
      
      const updatedText = isDeleting 
        ? currentJob.substring(0, currentText.length - 1)
        : currentJob.substring(0, currentText.length + 1);
      
      setCurrentText(updatedText);
      setTypingSpeed(isDeleting ? 50 : 150);
      
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentJobIndex, jobTitles]);

  const styles = {
    hero: {
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      position: 'relative',
      overflow: 'hidden',
      background: '#080110',
      padding: '20px 0'
    },
    container: {
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '0 20px',
      width: '100%',
      display: 'flex',
      flexDirection: 'column',
      gap: '40px'
    },
    headerSection: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '20px 0'
    },
    logo: {
      fontSize: '28px',
      fontWeight: '700',
      color: '#ffffff',
      textDecoration: 'none'
    },
    navLinks: {
      display: 'flex',
      gap: '40px',
      alignItems: 'center'
    },
    navLink: {
      color: 'rgba(255, 255, 255, 0.9)',
      textDecoration: 'none',
      fontSize: '16px',
      fontWeight: '500',
      transition: 'all 0.3s ease'
    },
    mainContent: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '60px',
      alignItems: 'center',
      marginTop: '40px'
    },
    textSection: {
      display: 'flex',
      flexDirection: 'column',
      gap: '24px'
    },
    greeting: {
      display: 'inline-block',
      padding: '8px 16px',
      borderRadius: '20px',
      background: 'rgba(255, 255, 255, 0.15)',
      border: '1px solid rgba(255, 255, 255, 0.3)',
      fontSize: '14px',
      fontWeight: '600',
      color: '#ffffff',
      backdropFilter: 'blur(10px)'
    },
    titleSection: {
      display: 'flex',
      flexDirection: 'column',
      gap: '10px'
    },
    mainTitle: {
      fontSize: '56px',
      fontWeight: '700',
      lineHeight: '1.1',
      color: '#ffffff',
      margin: 0
    },
    gradientText: {
      background: 'linear-gradient(45deg, #ffffff, #f0f0f0)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      backgroundClip: 'text',
      display: 'inline-block'
    },
    blackText: {
      color: '#000000',
      background: 'linear-gradient(45deg, #ffffff, #f0f0f0)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      backgroundClip: 'text',
      display: 'inline-block'
    },
    subtitleContainer: {
      height: '50px',
      display: 'flex',
      alignItems: 'center',
      margin: '10px 0'
    },
    subtitle: {
      fontSize: '32px',
      color: '#ffffff',
      fontWeight: '600',
      margin: 0,
      textShadow: '0 2px 4px rgba(0, 0, 0, 0.2)'
    },
    description: {
      fontSize: '18px',
      color: 'rgba(255, 255, 255, 0.9)',
      lineHeight: '1.6',
      maxWidth: '500px',
      textShadow: '0 1px 2px rgba(0, 0, 0, 0.1)',
      marginBottom: '10px'
    },
    statsSection: {
      display: 'flex',
      gap: '40px',
      marginTop: '20px'
    },
    statItem: {
      display: 'flex',
      flexDirection: 'column',
      gap: '4px'
    },
    statNumber: {
      fontSize: '36px',
      fontWeight: '700',
      color: '#ffffff',
      margin: 0,
      textShadow: '0 2px 4px rgba(0, 0, 0, 0.2)'
    },
    statLabel: {
      fontSize: '14px',
      color: 'rgba(255, 255, 255, 0.9)',
      textTransform: 'uppercase',
      letterSpacing: '1px'
    },
    actionButtons: {
      display: 'flex',
      gap: '20px',
      marginTop: '20px'
    },
    btn: {
      padding: '14px 32px',
      borderRadius: '8px',
      fontWeight: '600',
      textDecoration: 'none',
      display: 'inline-flex',
      alignItems: 'center',
      gap: '10px',
      transition: 'all 0.3s ease',
      border: 'none',
      cursor: 'pointer',
      fontSize: '16px',
      boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
    },
    btnPrimary: {
      background: 'linear-gradient(45deg, #ffffff, #f0f0f0)',
      color: '#000000'
    },
    imageSection: {
      position: 'relative',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center'
    },
    profileCard: {
      width: '400px',
      height: '400px',
      background: 'rgba(255, 255, 255, 0.1)',
      borderRadius: '20px',
      border: '1px solid rgba(255, 255, 255, 0.2)',
      overflow: 'hidden',
      position: 'relative',
      backdropFilter: 'blur(10px)',
      boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2)'
    },
    profileImageContainer: {
      width: '100%',
      height: '100%',
      position: 'relative',
      overflow: 'hidden',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    },
    profileImage: {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      transition: 'transform 0.5s ease'
    },
    fallbackImage: {
      width: '100%',
      height: '100%',
      background: 'linear-gradient(45deg, #534f5a, #787a7d)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'white',
      fontSize: '4rem'
    },
    contactInfo: {
      position: 'absolute',
      bottom: '0',
      left: '0',
      right: '0',
      padding: '20px',
      background: 'rgba(0, 0, 0, 0.7)',
      backdropFilter: 'blur(10px)'
    },
    contactList: {
      display: 'flex',
      flexDirection: 'column',
      gap: '10px'
    },
    contactItem: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      color: '#ffffff',
      fontSize: '14px'
    },
    contactIcon: {
      color: '#ffffff',
      opacity: 0.9
    },
    techSection: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: '30px',
      marginTop: '60px',
      width: '100%',
      gridColumn: '1 / -1'
    },
    techTitle: {
      fontSize: '28px',
      fontWeight: '600',
      color: '#ffffff',
      margin: 0
    },
    techBadges: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: '15px',
      justifyContent: 'center',
      maxWidth: '800px'
    },
    techBadge: {
      padding: '12px 24px',
      borderRadius: '25px',
      background: 'rgba(255, 255, 255, 0.15)',
      border: '1px solid rgba(255, 255, 255, 0.3)',
      color: '#ffffff',
      fontSize: '16px',
      fontWeight: '500',
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      transition: 'all 0.3s ease'
    },
    socialSection: {
      display: 'flex',
      justifyContent: 'center',
      gap: '25px',
      marginTop: '40px',
      gridColumn: '1 / -1'
    },
    socialLink: {
      width: '60px',
      height: '60px',
      borderRadius: '50%',
      background: 'rgba(255, 255, 255, 0.15)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: '#ffffff',
      textDecoration: 'none',
      fontSize: '24px',
      transition: 'all 0.3s ease',
      border: '1px solid rgba(255, 255, 255, 0.3)'
    },
    jobCursor: {
      display: 'inline-block',
      width: '3px',
      height: '35px',
      backgroundColor: '#ffffff',
      marginLeft: '5px',
      animation: 'blink 0.7s infinite'
    }
  };

  const techSkills = [
    { icon: '⚛️', name: 'React.js' },
    { icon: '☕', name: 'Java' },
    { icon: '🐍', name: 'Python' },
    { icon: '#️⃣', name: 'C#' },
    { icon: '💎', name: 'Ruby' },
    { icon: '🗄️', name: 'MySQL' },
    { icon: '🎨', name: 'HTML/CSS' },
    { icon: '⚡', name: 'JavaScript' }
  ];

  const photoSrc = process.env.PUBLIC_URL + '/images/photo.png';

  return (
    <section id="hero" style={styles.hero}>
      {/* Background gradient overlay */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        background: 'radial-gradient(circle at 20% 50%, rgba(139, 92, 246, 0.1) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(59, 130, 246, 0.1) 0%, transparent 50%)',
        zIndex: 0
      }}></div>
      
      <div style={{...styles.container, position: 'relative', zIndex: 1}}>
        {/* Header */}
        <div style={styles.headerSection}>
          <a href="#hero" style={styles.logo}>MB</a>
          <div style={styles.navLinks}>
            <a href="#about" style={styles.navLink} onMouseEnter={(e) => {
              e.currentTarget.style.color = '#ffffff';
              e.currentTarget.style.transform = 'translateY(-2px)';
            }} onMouseLeave={(e) => {
              e.currentTarget.style.color = 'rgba(255, 255, 255, 0.9)';
              e.currentTarget.style.transform = 'translateY(0)';
            }}>
              About
            </a>
            <a href="#experience" style={styles.navLink} onMouseEnter={(e) => {
              e.currentTarget.style.color = '#ffffff';
              e.currentTarget.style.transform = 'translateY(-2px)';
            }} onMouseLeave={(e) => {
              e.currentTarget.style.color = 'rgba(255, 255, 255, 0.9)';
              e.currentTarget.style.transform = 'translateY(0)';
            }}>
              Experience
            </a>
            <a href="#projects" style={styles.navLink} onMouseEnter={(e) => {
              e.currentTarget.style.color = '#ffffff';
              e.currentTarget.style.transform = 'translateY(-2px)';
            }} onMouseLeave={(e) => {
              e.currentTarget.style.color = 'rgba(255, 255, 255, 0.9)';
              e.currentTarget.style.transform = 'translateY(0)';
            }}>
              Projects
            </a>
            <a href="#contact" style={styles.navLink} onMouseEnter={(e) => {
              e.currentTarget.style.color = '#ffffff';
              e.currentTarget.style.transform = 'translateY(-2px)';
            }} onMouseLeave={(e) => {
              e.currentTarget.style.color = 'rgba(255, 255, 255, 0.9)';
              e.currentTarget.style.transform = 'translateY(0)';
            }}>
              Contact
            </a>
          </div>
        </div>

        {/* Main Content */}
        <div style={styles.mainContent}>
          {/* Left Column - Text Content */}
          <div style={styles.textSection}>
            <div style={styles.greeting}>
              👋 Hello, I'm
            </div>
            
            <div style={styles.titleSection}>
              <h1 style={styles.mainTitle}>
                <span style={styles.gradientText}>Maneesha</span>{' '}
                <span style={styles.blackText}>Balasooriya</span>
              </h1>
              
              <div style={styles.subtitleContainer}>
                <h2 style={styles.subtitle}>
                  {currentText}
                  <span style={styles.jobCursor}></span>
                </h2>
              </div>
            </div>
            
            <p style={styles.description}>
              Passionate full-stack developer with expertise in modern web technologies. 
              Currently pursuing BSc (Hons) in Software Engineering with focus on creating 
              innovative digital solutions and exceptional user experiences.
            </p>
            
            <div style={styles.statsSection}>
              <div style={styles.statItem}>
                <h3 style={styles.statNumber}>10+</h3>
                <span style={styles.statLabel}>Projects</span>
              </div>
              
              <div style={styles.statItem}>
                <h3 style={styles.statNumber}>100%</h3>
                <span style={styles.statLabel}>Client Satisfaction</span>
              </div>
            </div>
            
            <div style={styles.actionButtons}>
              <a
                href="#contact"
                style={{ ...styles.btn, ...styles.btnPrimary }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-3px)';
                  e.currentTarget.style.boxShadow = '0 10px 20px rgba(255, 255, 255, 0.3)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
                }}
              >
                <span>Get In Touch</span>
                <FaChevronRight />
              </a>
            </div>
          </div>
          
          {/* Right Column - Photo */}
          <div style={styles.imageSection}>
            <div style={styles.profileCard}>
              <div style={styles.profileImageContainer}>
                <img 
                  src={photoSrc}
                  alt="Maneesha Balasooriya" 
                  style={styles.profileImage}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'scale(1.05)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'scale(1)';
                  }}
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.parentElement.innerHTML = `
                      <div style="
                        width: 100%;
                        height: 100%;
                        background: linear-gradient(45deg, #8b5cf6, #3b82f6);
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        color: white;
                        font-size: 4rem;
                      ">
                        MB
                      </div>
                    `;
                  }}
                />
              </div>
              <div style={styles.contactInfo}>
                <div style={styles.contactList}>
                  <div style={styles.contactItem}>
                    <FaEnvelope style={styles.contactIcon} />
                    <span>maneeshabalasooriya2002@gmail.com</span>
                  </div>
                  <div style={styles.contactItem}>
                    <FaPhone style={styles.contactIcon} />
                    <span>+94 78 287 9933</span>
                  </div>
                  <div style={styles.contactItem}>
                    <FaMapMarkerAlt style={styles.contactIcon} />
                    <span>Gampaha, Sri Lanka</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Tech Skills Section */}
          <div style={styles.techSection}>
            <h3 style={styles.techTitle}>Technical Skills</h3>
            <div style={styles.techBadges}>
              {techSkills.map((skill, index) => (
                <div 
                  key={index} 
                  style={styles.techBadge}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.25)';
                    e.currentTarget.style.transform = 'translateY(-3px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.15)';
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}
                >
                  <span>{skill.icon}</span>
                  <span>{skill.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Social Links */}
          <div style={styles.socialSection}>
            <a
              href="https://linkedin.com/in/maneesha-balasooriya"
              target="_blank"
              rel="noopener noreferrer"
              style={styles.socialLink}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.25)';
                e.currentTarget.style.transform = 'scale(1.1)';
                e.currentTarget.style.boxShadow = '0 6px 12px rgba(255, 255, 255, 0.2)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.15)';
                e.currentTarget.style.transform = 'scale(1)';
                e.currentTarget.style.boxShadow = 'none';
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
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.25)';
                e.currentTarget.style.transform = 'scale(1.1)';
                e.currentTarget.style.boxShadow = '0 6px 12px rgba(255, 255, 255, 0.2)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.15)';
                e.currentTarget.style.transform = 'scale(1)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              <FaGithub />
            </a>
          </div>
        </div>
      </div>
      
      {/* CSS Animations */}
      <style>
        {`
          @keyframes blink {
            0%, 100% {
              opacity: 1;
            }
            50% {
              opacity: 0;
            }
          }
          
          /* Responsive Styles */
          @media (max-width: 1024px) {
            .main-content {
              grid-template-columns: 1fr;
              gap: 40px;
              text-align: center;
            }
            
            .greeting {
              align-self: center;
            }
            
            .stats-section {
              justify-content: center;
            }
            
            .action-buttons {
              justify-content: center;
            }
            
            .profile-card {
              margin: 0 auto;
              width: 350px;
              height: 350px;
            }
          }
          
          @media (max-width: 768px) {
            .nav-links {
              display: none;
            }
            
            .main-title {
              font-size: 42px;
            }
            
            .subtitle {
              font-size: 24px;
            }
            
            .stat-number {
              font-size: 28px;
            }
            
            .profile-card {
              width: 300px;
              height: 300px;
            }
            
            .action-buttons {
              flex-direction: column;
              align-items: center;
            }
            
            .btn {
              width: 100%;
              max-width: 300px;
              justify-content: center;
            }
            
            .contact-info {
              padding: 15px;
            }
            
            .contact-item {
              font-size: 12px;
            }
          }
          
          @media (max-width: 480px) {
            .container {
              padding: 0 15px;
            }
            
            .main-title {
              font-size: 32px;
            }
            
            .subtitle {
              font-size: 20px;
            }
            
            .description {
              font-size: 16px;
            }
            
            .stats-section {
              flex-direction: column;
              gap: 20px;
            }
            
            .stat-number {
              font-size: 32px;
            }
            
            .profile-card {
              width: 250px;
              height: 250px;
            }
            
            .tech-badge {
              padding: 10px 20px;
              font-size: 14px;
            }
            
            .social-link {
              width: 50px;
              height: 50px;
              font-size: 20px;
            }
          }
        `}
      </style>
    </section>
  );
};

export default Hero;