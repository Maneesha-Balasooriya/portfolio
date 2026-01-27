// src/components/Certifications.jsx
import React, { useState, useEffect } from 'react';
import { FaCertificate, FaCalendarAlt, FaUniversity, FaTimes, FaCamera, FaPalette } from 'react-icons/fa';

const Certifications = () => {
  const [selectedCertificate, setSelectedCertificate] = useState(null);

  const certifications = [
    {
      title: "Python for Beginners",
      issuer: "University of Moratuwa",
      date: "November 2025",
      description: "Centre for Open & Distance Learning",
      imageUrl: "/images/UOM.jpg"
    },
    {
      title: "Learn Database Design using PostgreSQL",
      issuer: "Eduonix",
      date: "November 2025",
      description: "Database design and implementation",
      imageUrl: "/images/PSQL.jpg"
    },
    {
      title: "WordPress Training For Beginners",
      issuer: "Eduonix",
      date: "October 2025",
      description: "Complete WordPress development course",
      imageUrl: "/images/wordpress.jpg"
    },
    {
      title: "Basics of Computer Networking",
      issuer: "Great Learning Academy",
      date: "September 2024",
      description: "Networking fundamentals and protocols",
      imageUrl: "/images/computerNetworking.jpeg"
    },
    {
      title: "Introduction to Data Structures",
      issuer: "Alison",
      date: "September 2024",
      description: "Fundamental data structures concepts",
      imageUrl: "/images/DSA.jpg"
    },
    {
      title: "Photography Workshop",
      issuer: "LNBTI Media Club",
      date: "June 2025",
      description: "Practical learning in photography to enhance creativity and technical skills in visual media",
      imageUrl: "/images/photography.jpg" 
    },
    {
      title: "Online Graphic Certificate Course",
      issuer: "SITCA Online Course Program",
      date: "2021",
      description: "Graphic design certification through comprehensive online program",
      imageUrl: "/images/graphic.jpg" 
    }
  ];

  // Get icon based on certification type
  const getCertificateIcon = (cert) => {
    if (cert.title.includes("Photography")) {
      return <FaCamera style={{ fontSize: '1.5rem', color: '#ffffff' }} />;
    } else if (cert.title.includes("Graphic")) {
      return <FaPalette style={{ fontSize: '1.5rem', color: '#ffffff' }} />;
    } else {
      return <FaCertificate style={{ fontSize: '1.5rem', color: '#ffffff' }} />;
    }
  };

  const handleViewCertificate = (cert) => {
    setSelectedCertificate(cert);
  };

  const handleCloseModal = () => {
    setSelectedCertificate(null);
  };

  // Close modal on ESC key press
  useEffect(() => {
    const handleEscKey = (event) => {
      if (event.key === 'Escape') {
        handleCloseModal();
      }
    };

    document.addEventListener('keydown', handleEscKey);
    return () => {
      document.removeEventListener('keydown', handleEscKey);
    };
  }, []);

  // Close modal when clicking outside
  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      handleCloseModal();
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
      gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
      gap: '1.5rem'
    },
    card: {
      background: 'rgba(255, 255, 255, 0.05)',
      backdropFilter: 'blur(10px)',
      border: '1px solid rgba(255, 255, 255, 0.1)',
      borderRadius: '16px',
      padding: '24px',
      position: 'relative',
      overflow: 'hidden',
      transition: 'all 0.3s ease'
    },
    cardGlow: {
      position: 'absolute',
      right: '-1.5rem',
      top: '-1.5rem',
      width: '6rem',
      height: '6rem',
      background: 'radial-gradient(circle, rgba(255, 255, 255, 0.1) 0%, transparent 70%)',
      borderRadius: '50%',
      filter: 'blur(20px)',
      transition: 'transform 0.3s ease'
    },
    cardIconContainer: {
      width: '48px',
      height: '48px',
      borderRadius: '12px',
      background: 'rgba(255, 255, 255, 0.1)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: '1rem',
      border: '1px solid rgba(255, 255, 255, 0.2)'
    },
    certificateTitle: {
      fontSize: '1.25rem',
      fontWeight: '600',
      marginBottom: '0.25rem',
      color: '#ffffff'
    },
    issuerText: {
      display: 'flex',
      alignItems: 'center',
      color: 'rgba(255, 255, 255, 0.6)',
      fontSize: '0.9rem'
    },
    description: {
      color: 'rgba(255, 255, 255, 0.8)',
      marginBottom: '1rem',
      minHeight: '60px'
    },
    cardFooter: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingTop: '1rem',
      borderTop: '1px solid rgba(255, 255, 255, 0.1)'
    },
    dateText: {
      display: 'flex',
      alignItems: 'center',
      color: 'rgba(255, 255, 255, 0.6)',
      fontSize: '0.875rem'
    },
    viewButton: {
      padding: '0.25rem 1rem',
      borderRadius: '50px',
      fontSize: '0.875rem',
      background: 'rgba(255, 255, 255, 0.1)',
      border: '1px solid rgba(255, 255, 255, 0.2)',
      color: 'rgba(255, 255, 255, 0.9)',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem'
    },
    modalBackdrop: {
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0, 0, 0, 0.9)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 9999,
      padding: '1rem',
      backdropFilter: 'blur(10px)',
      animation: 'fadeIn 0.3s ease'
    },
    modalContent: {
      backgroundColor: '#1a1a2e',
      borderRadius: '20px',
      maxWidth: '90%',
      maxHeight: '90vh',
      width: '900px',
      overflow: 'hidden',
      boxShadow: '0 25px 50px rgba(255, 255, 255, 0.1)',
      border: '1px solid rgba(255, 255, 255, 0.2)',
      animation: 'slideUp 0.3s ease'
    },
    modalHeader: {
      padding: '1.5rem 2rem',
      borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      background: 'rgba(255, 255, 255, 0.05)'
    },
    modalTitle: {
      fontSize: '1.5rem',
      fontWeight: '600',
      marginBottom: '0.25rem',
      color: '#ffffff'
    },
    modalIssuer: {
      color: 'rgba(255, 255, 255, 0.8)',
      fontSize: '0.9rem'
    },
    closeButton: {
      background: 'rgba(255, 255, 255, 0.1)',
      border: 'none',
      borderRadius: '50%',
      width: '44px',
      height: '44px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      cursor: 'pointer',
      color: 'white',
      fontSize: '1.25rem',
      transition: 'all 0.3s ease'
    },
    imageContainer: {
      padding: '2rem',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      overflow: 'auto',
      maxHeight: 'calc(90vh - 140px)'
    },
    imageWrapper: {
      borderRadius: '12px',
      overflow: 'hidden',
      boxShadow: '0 15px 40px rgba(255, 255, 255, 0.05)',
      maxWidth: '100%',
      border: '1px solid rgba(255, 255, 255, 0.1)'
    },
    certificateImage: {
      maxWidth: '100%',
      height: 'auto',
      display: 'block',
      transition: 'transform 0.3s ease'
    },
    modalFooter: {
      padding: '1rem 2rem',
      borderTop: '1px solid rgba(255, 255, 255, 0.1)',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      background: 'rgba(0, 0, 0, 0.2)'
    },
    tipText: {
      color: 'rgba(255, 255, 255, 0.6)',
      fontSize: '0.875rem',
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem'
    },
    closeModalButton: {
      padding: '0.5rem 1.5rem',
      borderRadius: '50px',
      background: 'rgba(255, 255, 255, 0.1)',
      border: '1px solid rgba(255, 255, 255, 0.2)',
      color: 'rgba(255, 255, 255, 0.9)',
      cursor: 'pointer',
      fontSize: '0.875rem',
      fontWeight: '500',
      transition: 'all 0.3s ease',
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem'
    }
  };

  return (
    <>
      <section id="certifications" style={styles.section}>
        <div style={styles.container}>
          <div style={styles.textCenter}>
            <h2 style={styles.title}>
              Certifications
            </h2>
            <div style={styles.titleLine}></div>
            <p style={styles.subtitle}>
              Professional certifications and completed courses
            </p>
          </div>

          <div style={styles.gridContainer}>
            {certifications.map((cert, index) => (
              <div
                key={index}
                style={styles.card}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-5px)';
                  e.currentTarget.style.boxShadow = '0 10px 30px rgba(255, 255, 255, 0.1)';
                  e.currentTarget.style.border = '1px solid rgba(255, 255, 255, 0.2)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                  e.currentTarget.style.border = '1px solid rgba(255, 255, 255, 0.1)';
                }}
              >
                {/* Certificate Background Effect */}
                <div style={styles.cardGlow}></div>
                
                <div style={{ position: 'relative', zIndex: '10' }}>
                  <div style={{ display: 'flex', alignItems: 'flex-start', marginBottom: '1rem' }}>
                    <div style={styles.cardIconContainer}>
                      {getCertificateIcon(cert)}
                    </div>
                    <div>
                      <h3 style={styles.certificateTitle}>
                        {cert.title}
                      </h3>
                      <div style={styles.issuerText}>
                        <FaUniversity style={{ marginRight: '0.5rem' }} />
                        <span>{cert.issuer}</span>
                      </div>
                    </div>
                  </div>

                  <p style={styles.description}>
                    {cert.description}
                  </p>

                  <div style={styles.cardFooter}>
                    <div style={styles.dateText}>
                      <FaCalendarAlt style={{ marginRight: '0.5rem' }} />
                      <span>Completed: {cert.date}</span>
                    </div>
                    <button 
                      onClick={() => handleViewCertificate(cert)}
                      style={styles.viewButton}
                      onMouseEnter={(e) => {
                        e.target.style.background = 'rgba(255, 255, 255, 0.15)';
                        e.target.style.color = '#ffffff';
                        e.target.style.transform = 'translateY(-2px)';
                        e.target.style.boxShadow = '0 5px 15px rgba(255, 255, 255, 0.1)';
                      }}
                      onMouseLeave={(e) => {
                        e.target.style.background = 'rgba(255, 255, 255, 0.1)';
                        e.target.style.color = 'rgba(255, 255, 255, 0.9)';
                        e.target.style.transform = 'translateY(0)';
                        e.target.style.boxShadow = 'none';
                      }}
                    >
                      <FaCertificate style={{ fontSize: '0.875rem' }} />
                      View
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certificate Modal */}
      {selectedCertificate && (
        <div 
          style={styles.modalBackdrop}
          onClick={handleBackdropClick}
        >
          <div style={styles.modalContent}>
            {/* Modal Header */}
            <div style={styles.modalHeader}>
              <div>
                <h3 style={styles.modalTitle}>
                  {selectedCertificate.title}
                </h3>
                <p style={styles.modalIssuer}>
                  <FaUniversity style={{ marginRight: '0.5rem', display: 'inline' }} />
                  Issued by: {selectedCertificate.issuer} • {selectedCertificate.date}
                </p>
              </div>
              <button
                onClick={handleCloseModal}
                style={styles.closeButton}
                onMouseEnter={(e) => {
                  e.target.style.background = 'rgba(255, 255, 255, 0.2)';
                  e.target.style.transform = 'rotate(90deg) scale(1.1)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = 'rgba(255, 255, 255, 0.1)';
                  e.target.style.transform = 'rotate(0deg) scale(1)';
                }}
              >
                <FaTimes />
              </button>
            </div>

            {/* Certificate Image */}
            <div style={styles.imageContainer}>
              <div style={styles.imageWrapper}>
                <img
                  src={selectedCertificate.imageUrl}
                  alt={`${selectedCertificate.title} Certificate`}
                  style={styles.certificateImage}
                  onMouseEnter={(e) => {
                    e.target.style.transform = 'scale(1.02)';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.transform = 'scale(1)';
                  }}
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = "https://via.placeholder.com/800x600/1a1a2e/ffffff?text=Certificate+Preview+Not+Available";
                  }}
                />
              </div>
            </div>

            {/* Modal Footer */}
            <div style={styles.modalFooter}>
              <p style={styles.tipText}>
                <span style={{ color: '#ffffff' }}>Tip:</span>
                Click outside, press ESC, or close button to exit
              </p>
              <button
                onClick={handleCloseModal}
                style={styles.closeModalButton}
                onMouseEnter={(e) => {
                  e.target.style.background = 'rgba(255, 255, 255, 0.15)';
                  e.target.style.border = '1px solid rgba(255, 255, 255, 0.3)';
                  e.target.style.color = '#ffffff';
                  e.target.style.transform = 'translateY(-2px)';
                  e.target.style.boxShadow = '0 8px 20px rgba(255, 255, 255, 0.1)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = 'rgba(255, 255, 255, 0.1)';
                  e.target.style.border = '1px solid rgba(255, 255, 255, 0.2)';
                  e.target.style.color = 'rgba(255, 255, 255, 0.9)';
                  e.target.style.transform = 'translateY(0)';
                  e.target.style.boxShadow = 'none';
                }}
              >
                <FaTimes style={{ fontSize: '0.875rem' }} />
                Close Preview
              </button>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes slideUp {
          from { 
            opacity: 0;
            transform: translateY(20px);
          }
          to { 
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </>
  );
};

export default Certifications;