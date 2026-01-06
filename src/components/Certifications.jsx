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
      imageUrl: "/images/UOM.jpeg"
    },
    {
      title: "Learn Database Design using PostgreSQL",
      issuer: "Eduonix",
      date: "November 2025",
      description: "Database design and implementation",
      imageUrl: "/images/PSQL.jpeg"
    },
    {
      title: "WordPress Training For Beginners",
      issuer: "Eduonix",
      date: "October 2025",
      description: "Complete WordPress development course",
      imageUrl: "/images/WordPress.jpeg"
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
      imageUrl: "/images/DSA.jpeg"
    },
    
    {
      title: "Photography Workshop",
      issuer: "LNBTI Media Club",
      date: "June 2025",
      description: "Practical learning in photography to enhance creativity and technical skills in visual media",
      imageUrl: "/images/photography.jpeg" 
    },
    {
      title: "Online Graphic Certificate Course",
      issuer: "SITCA Online Course Program",
      date: "2021",
      description: "Graphic design certification through comprehensive online program",
      imageUrl: "/images/graphic.jpeg" 
    }
  ];

  // Get icon based on certification type
  const getCertificateIcon = (cert) => {
    if (cert.title.includes("Photography")) {
      return <FaCamera style={{ fontSize: '1.5rem', color: '#8b5cf6' }} />;
    } else if (cert.title.includes("Graphic")) {
      return <FaPalette style={{ fontSize: '1.5rem', color: '#8b5cf6' }} />;
    } else {
      return <FaCertificate style={{ fontSize: '1.5rem', color: '#8b5cf6' }} />;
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

  return (
    <>
      <section id="certifications" className="section animate-fade-in">
        <div className="container">
          <div className="text-center" style={{ marginBottom: '4rem' }}>
            <h2 className="section-title">
              <span className="gradient-text">Certifications</span>
            </h2>
            <div className="title-line"></div>
            <p className="section-subtitle">
              Professional certifications and completed courses
            </p>
          </div>

          <div className="grid grid-cols-3" style={{ gap: '1.5rem' }}>
            {certifications.map((cert, index) => (
              <div
                key={index}
                className="card"
                style={{ 
                  position: 'relative', 
                  overflow: 'hidden',
                  transition: 'transform 0.3s ease, box-shadow 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-5px)';
                  e.currentTarget.style.boxShadow = '0 10px 30px rgba(139, 92, 246, 0.2)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                {/* Certificate Background Effect */}
                <div style={{
                  position: 'absolute',
                  right: '-1.5rem',
                  top: '-1.5rem',
                  width: '6rem',
                  height: '6rem',
                  background: 'radial-gradient(circle, rgba(139, 92, 246, 0.1) 0%, transparent 70%)',
                  borderRadius: '50%',
                  filter: 'blur(20px)',
                  transition: 'transform 0.3s ease'
                }}></div>
                
                <div style={{ position: 'relative', zIndex: '10' }}>
                  <div style={{ display: 'flex', alignItems: 'flex-start', marginBottom: '1rem' }}>
                    <div style={{
                      width: '48px',
                      height: '48px',
                      borderRadius: '12px',
                      background: 'linear-gradient(45deg, rgba(139, 92, 246, 0.2), rgba(59, 130, 246, 0.2))',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginRight: '1rem'
                    }}>
                      {getCertificateIcon(cert)}
                    </div>
                    <div>
                      <h3 style={{ 
                        fontSize: '1.25rem', 
                        fontWeight: '600', 
                        marginBottom: '0.25rem',
                        background: 'linear-gradient(45deg, #8b5cf6, #3b82f6)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text'
                      }}>
                        {cert.title}
                      </h3>
                      <div style={{ display: 'flex', alignItems: 'center', color: 'rgba(255, 255, 255, 0.6)', fontSize: '0.9rem' }}>
                        <FaUniversity style={{ marginRight: '0.5rem' }} />
                        <span>{cert.issuer}</span>
                      </div>
                    </div>
                  </div>

                  <p style={{ 
                    color: 'rgba(255, 255, 255, 0.8)', 
                    marginBottom: '1rem',
                    minHeight: '60px'
                  }}>
                    {cert.description}
                  </p>

                  <div style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'space-between', 
                    paddingTop: '1rem', 
                    borderTop: '1px solid rgba(255, 255, 255, 0.1)'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', color: 'rgba(255, 255, 255, 0.6)', fontSize: '0.875rem' }}>
                      <FaCalendarAlt style={{ marginRight: '0.5rem' }} />
                      <span>Completed: {cert.date}</span>
                    </div>
                    <button 
                      onClick={() => handleViewCertificate(cert)}
                      style={{
                        padding: '0.25rem 1rem',
                        borderRadius: '50px',
                        fontSize: '0.875rem',
                        background: 'linear-gradient(45deg, rgba(139, 92, 246, 0.2), rgba(59, 130, 246, 0.2))',
                        border: '1px solid rgba(139, 92, 246, 0.3)',
                        color: 'white',
                        cursor: 'pointer',
                        transition: 'all 0.3s ease',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem'
                      }}
                      onMouseEnter={(e) => {
                        e.target.style.background = 'linear-gradient(45deg, rgba(139, 92, 246, 0.4), rgba(59, 130, 246, 0.4))';
                        e.target.style.transform = 'translateY(-2px)';
                        e.target.style.boxShadow = '0 5px 15px rgba(139, 92, 246, 0.3)';
                      }}
                      onMouseLeave={(e) => {
                        e.target.style.background = 'linear-gradient(45deg, rgba(139, 92, 246, 0.2), rgba(59, 130, 246, 0.2))';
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

          {/* References Section */}
          <div className="card" style={{ 
            marginTop: '4rem', 
            padding: '2rem',
            background: 'linear-gradient(45deg, rgba(139, 92, 246, 0.05), rgba(59, 130, 246, 0.05))',
            border: '1px solid rgba(139, 92, 246, 0.1)'
          }}>
            <h3 style={{ 
              fontSize: '1.75rem', 
              fontWeight: '600', 
              marginBottom: '1.5rem', 
              textAlign: 'center',
              background: 'linear-gradient(45deg, #8b5cf6, #3b82f6)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}>
              References
            </h3>
            <div style={{ maxWidth: '42rem', margin: '0 auto' }}>
              <div style={{
                padding: '1.5rem',
                borderRadius: '16px',
                background: 'linear-gradient(45deg, rgba(139, 92, 246, 0.1), rgba(59, 130, 246, 0.1))',
                border: '1px solid rgba(139, 92, 246, 0.2)'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', marginBottom: '1rem' }}>
                  <div style={{
                    width: '64px',
                    height: '64px',
                    borderRadius: '50%',
                    background: 'linear-gradient(45deg, #8b5cf6, #3b82f6)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginRight: '1rem',
                    fontSize: '1.5rem',
                    fontWeight: '700',
                    boxShadow: '0 5px 15px rgba(139, 92, 246, 0.3)'
                  }}>
                    KS
                  </div>
                  <div>
                    <h4 style={{ fontSize: '1.25rem', fontWeight: '600', color: 'white' }}>
                      K. G. P. H Samanthi
                    </h4>
                    <p style={{ color: 'rgba(255, 255, 255, 0.8)' }}>
                      Lecturer of Lanka Nippon Biztech Institute
                    </p>
                  </div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', color: 'rgba(255, 255, 255, 0.8)' }}>
                    <span style={{ fontWeight: '500', marginRight: '0.75rem', color: '#8b5cf6' }}>Phone:</span>
                    <span>+94(71)372 4818</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', color: 'rgba(255, 255, 255, 0.8)' }}>
                    <span style={{ fontWeight: '500', marginRight: '0.75rem', color: '#8b5cf6' }}>Email:</span>
                    <span>hansika@edu.lnbtl.lk</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Certificate Modal */}
      {selectedCertificate && (
        <div 
          style={{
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
          }}
          onClick={handleBackdropClick}
        >
          <div style={{
            backgroundColor: '#1a1a2e',
            borderRadius: '20px',
            maxWidth: '90%',
            maxHeight: '90vh',
            width: '900px',
            overflow: 'hidden',
            boxShadow: '0 25px 50px rgba(0, 0, 0, 0.5)',
            border: '1px solid rgba(139, 92, 246, 0.3)',
            animation: 'slideUp 0.3s ease'
          }}>
            {/* Modal Header */}
            <div style={{
              padding: '1.5rem 2rem',
              borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              background: 'linear-gradient(45deg, rgba(139, 92, 246, 0.1), rgba(59, 130, 246, 0.1))'
            }}>
              <div>
                <h3 style={{ 
                  fontSize: '1.5rem', 
                  fontWeight: '600', 
                  marginBottom: '0.25rem',
                  background: 'linear-gradient(45deg, #8b5cf6, #3b82f6)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text'
                }}>
                  {selectedCertificate.title}
                </h3>
                <p style={{ color: 'rgba(255, 255, 255, 0.8)', fontSize: '0.9rem' }}>
                  <FaUniversity style={{ marginRight: '0.5rem', display: 'inline' }} />
                  Issued by: {selectedCertificate.issuer} • {selectedCertificate.date}
                </p>
              </div>
              <button
                onClick={handleCloseModal}
                style={{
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
                }}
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
            <div style={{
              padding: '2rem',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              overflow: 'auto',
              maxHeight: 'calc(90vh - 140px)'
            }}>
              <div style={{
                borderRadius: '12px',
                overflow: 'hidden',
                boxShadow: '0 15px 40px rgba(0, 0, 0, 0.4)',
                maxWidth: '100%',
                border: '1px solid rgba(255, 255, 255, 0.1)'
              }}>
                <img
                  src={selectedCertificate.imageUrl}
                  alt={`${selectedCertificate.title} Certificate`}
                  style={{
                    maxWidth: '100%',
                    height: 'auto',
                    display: 'block',
                    transition: 'transform 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.transform = 'scale(1.02)';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.transform = 'scale(1)';
                  }}
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = "https://via.placeholder.com/800x600/1a1a2e/8b5cf6?text=Certificate+Preview+Not+Available";
                  }}
                />
              </div>
            </div>

            {/* Modal Footer */}
            <div style={{
              padding: '1rem 2rem',
              borderTop: '1px solid rgba(255, 255, 255, 0.1)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              background: 'rgba(0, 0, 0, 0.2)'
            }}>
              <p style={{ 
                color: 'rgba(255, 255, 255, 0.6)', 
                fontSize: '0.875rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}>
                <span style={{ color: '#8b5cf6' }}>Tip:</span>
                Click outside, press ESC, or close button to exit
              </p>
              <button
                onClick={handleCloseModal}
                style={{
                  padding: '0.5rem 1.5rem',
                  borderRadius: '50px',
                  background: 'linear-gradient(45deg, #8b5cf6, #3b82f6)',
                  border: 'none',
                  color: 'white',
                  cursor: 'pointer',
                  fontSize: '0.875rem',
                  fontWeight: '500',
                  transition: 'all 0.3s ease',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem'
                }}
                onMouseEnter={(e) => {
                  e.target.style.transform = 'translateY(-2px)';
                  e.target.style.boxShadow = '0 8px 20px rgba(139, 92, 246, 0.4)';
                }}
                onMouseLeave={(e) => {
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