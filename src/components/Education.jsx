import React from 'react';
import { FaGraduationCap, FaCalendarAlt, FaMapMarkerAlt, FaStar, FaLaptopCode, FaBook } from 'react-icons/fa';

const Education = () => {
  const educationData = [
    {
      degree: "BSc(Hons) in Software Engineering",
      period: "2023 - Present",
      institute: "Lanka Nippon BizTech Institute",
      location: "Gampaha",
      gpa: "GPA: 3.00",
      icon: "🎓",
      description: "Currently pursuing undergraduate degree with focus on modern software development, web technologies, and full-stack development.",
      subjects: ["Software Engineering", "Web Development", "Database Systems", "Data Structures", "Algorithms"]
    },
    {
      degree: "Aquinas English Diploma",
      period: "2022 - 2023",
      institute: "BCI Campus Negombo",
      location: "Negombo",
      icon: "📘",
      description: "Advanced English language proficiency certification focusing on professional communication and technical writing.",
      subjects: ["Advanced English", "Professional Communication", "Technical Writing", "Presentation Skills"]
    },
    {
      degree: "Computer Science Certificate Course",
      period: "2022",
      institute: "Technical Careerist Association (pvt) Ltd",
      location: "",
      icon: "💻",
      description: "Foundation course in computer science fundamentals covering programming basics and software development principles.",
      subjects: ["Programming Fundamentals", "Computer Basics", "Software Development", "Problem Solving"]
    },
    {
      degree: "GCE Advanced Level - Technology Stream",
      period: "2019 - 2021",
      institute: "Gnanodaya National College - Dulapitiya",
      location: "Dulapitiya",
      grades: "Science For Technology: B| Engineering Technology: C | Information & Communication Technology: C",
      icon: "📚",
      description: "Completed GCE Advanced Level examination in Technology Stream with specialization in Information & Communication Technology.",
      subjects: ["Science For Technology", "Engineering Technology", "General English"],
      stream: "Technology Stream",
      specialization: "Information & Communication Technology"
    },
    {
      degree: "GCE Ordinary Level",
      period: "2018",
      institute: "Roman Catholic Junior School - Minuwangoda",
      location: "Minuwangoda",
      icon: "📖",
      description: "Completed GCE Ordinary Level examination with distinctions in Mathematics, Science, and Information & Communication Technology.",
      subjects: ["Information & Communication Technology", "Mathematics", "Science", "English", "Sinhala", "Buddhism", "History", "Civic", "Dancing"],
    }
  ];

  const styles = {
    section: {
      padding: '80px 0',
      position: 'relative',
      background: 'linear-gradient(180deg, #0a0a0a 0%, #1a1a2e 100%)'
    },
    container: {
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '0 20px'
    },
    textCenter: {
      textAlign: 'center',
      marginBottom: '64px'
    },
    title: {
      fontSize: '48px',
      fontWeight: '700',
      marginBottom: '16px',
      color: '#ffffff',
      textShadow: '0 2px 10px rgba(96, 165, 250, 0.5)'
    },
    titleLine: {
      width: '96px',
      height: '4px',
      background: 'linear-gradient(45deg, #60a5fa, #3b82f6)',
      margin: '0 auto 24px',
      borderRadius: '2px',
      boxShadow: '0 2px 10px rgba(96, 165, 250, 0.3)'
    },
    subtitle: {
      color: 'rgba(255, 255, 255, 0.9)',
      maxWidth: '768px',
      margin: '0 auto',
      fontSize: '18px',
      lineHeight: '1.6'
    },
    timeline: {
      position: 'relative',
      maxWidth: '800px',
      margin: '0 auto'
    },
    timelineLine: {
      position: 'absolute',
      left: '50%',
      transform: 'translateX(-50%)',
      width: '2px',
      height: '100%',
      background: 'linear-gradient(180deg, #60a5fa, #3b82f6)',
      display: 'none'
    },
    timelineItem: {
      position: 'relative',
      marginBottom: '48px',
      width: '100%'
    },
    contentCard: {
      background: 'rgba(255, 255, 255, 0.05)',
      backdropFilter: 'blur(10px)',
      border: '1px solid rgba(255, 255, 255, 0.1)',
      borderRadius: '20px',
      padding: '30px',
      transition: 'all 0.3s ease',
      position: 'relative',
      overflow: 'hidden'
    },
    cardGlow: {
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      background: 'radial-gradient(circle at 50% 0%, rgba(96, 165, 250, 0.1) 0%, transparent 70%)',
      zIndex: -1
    },
    flexStart: {
      display: 'flex',
      alignItems: 'flex-start',
      marginBottom: '20px'
    },
    iconContainer: {
      width: '60px',
      height: '60px',
      borderRadius: '15px',
      background: 'linear-gradient(45deg, rgba(96, 165, 250, 0.2), rgba(59, 130, 246, 0.2))',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: '20px',
      fontSize: '28px',
      border: '1px solid rgba(96, 165, 250, 0.3)',
      boxShadow: '0 10px 20px rgba(96, 165, 250, 0.1)'
    },
    degreeTitle: {
      fontSize: '22px',
      fontWeight: '700',
      marginBottom: '8px',
      color: '#ffffff'
    },
    periodText: {
      display: 'flex',
      alignItems: 'center',
      color: '#ffffff',
      fontSize: '15px',
      marginBottom: '12px',
      fontWeight: '500'
    },
    infoItem: {
      display: 'flex',
      alignItems: 'center',
      color: 'rgba(255, 255, 255, 0.9)',
      marginBottom: '10px',
      fontSize: '15px'
    },
    whiteIcon: {
      color: '#ffffff',
      marginRight: '12px',
      fontSize: '16px'
    },
    lightGrayIcon: {
      color: '#e6e6e6',
      marginRight: '12px',
      fontSize: '16px'
    },
    yellowIcon: {
      color: '#fbbf24',
      marginRight: '12px',
      fontSize: '16px'
    },
    description: {
      color: 'rgba(255, 255, 255, 0.8)',
      margin: '20px 0',
      fontSize: '15px',
      lineHeight: '1.6'
    },
    subjectsContainer: {
      margin: '20px 0'
    },
    subjectsTitle: {
      color: '#ffffff',
      fontSize: '16px',
      fontWeight: '600',
      marginBottom: '10px',
      display: 'flex',
      alignItems: 'center',
      gap: '8px'
    },
    subjectsGrid: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: '10px',
      marginTop: '10px'
    },
    subjectBadge: {
      background: 'rgba(96, 165, 250, 0.1)',
      border: '1px solid rgba(96, 165, 250, 0.3)',
      borderRadius: '20px',
      padding: '6px 15px',
      fontSize: '13px',
      color: 'rgba(255, 255, 255, 0.9)',
      display: 'flex',
      alignItems: 'center',
      gap: '6px',
      transition: 'all 0.3s ease'
    },
    streamBadge: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '8px',
      background: 'linear-gradient(45deg, rgba(96, 165, 250, 0.2), rgba(59, 130, 246, 0.2))',
      border: '1px solid rgba(96, 165, 250, 0.3)',
      borderRadius: '12px',
      padding: '8px 16px',
      marginTop: '15px',
      color: '#ffffff',
      fontSize: '14px',
      fontWeight: '500'
    },
    achievementsContainer: {
      marginTop: '20px',
      padding: '15px',
      background: 'rgba(96, 165, 250, 0.1)',
      border: '1px solid rgba(96, 165, 250, 0.3)',
      borderRadius: '12px'
    },
    achievementItem: {
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      color: 'rgba(255, 255, 255, 0.9)',
      marginBottom: '8px',
      fontSize: '14px'
    },
    achievementIcon: {
      color: '#ffffff'
    },
    gradesContainer: {
      marginTop: '15px',
      padding: '15px',
      background: 'rgba(96, 165, 250, 0.1)',
      border: '1px solid rgba(96, 165, 250, 0.3)',
      borderRadius: '12px'
    },
    gradeItem: {
      color: 'rgba(255, 255, 255, 0.9)',
      fontSize: '14px',
      lineHeight: '1.5'
    }
  };

  return (
    <section id="education" style={styles.section}>
      <div style={styles.container}>
        <div style={styles.textCenter}>
          <h2 style={styles.title}>Academic Journey</h2>
          <div style={styles.titleLine}></div>
          <p style={styles.subtitle}>
            My educational background showcasing my journey in technology and software development
          </p>
        </div>

        <div style={styles.timeline}>
          <div style={styles.timelineLine}></div>

          {educationData.map((edu, index) => (
            <div 
              key={index} 
              style={{...styles.timelineItem, '--index': index}} 
              className="education-card"
            >
              <div
                style={styles.contentCard}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-8px)';
                  e.currentTarget.style.boxShadow = '0 20px 40px rgba(96, 165, 250, 0.2)';
                  e.currentTarget.style.border = '1px solid rgba(96, 165, 250, 0.4)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                  e.currentTarget.style.border = '1px solid rgba(255, 255, 255, 0.1)';
                }}
              >
                <div style={styles.cardGlow}></div>
                
                <div style={styles.flexStart}>
                  <div style={styles.iconContainer}>
                    <span>{edu.icon}</span>
                  </div>
                  <div style={{ flex: 1 }}>
                    <h3 style={styles.degreeTitle}>{edu.degree}</h3>
                    <div style={styles.periodText}>
                      <FaCalendarAlt style={{ marginRight: '10px', color: '#60a5fa' }} />
                      <span>{edu.period}</span>
                    </div>
                    
                    <div>
                      <div style={styles.infoItem}>
                        <FaGraduationCap style={{ color: '#60a5fa', marginRight: '12px', fontSize: '16px' }} />
                        <span>{edu.institute}</span>
                      </div>
                      {edu.location && (
                        <div style={styles.infoItem}>
                          <FaMapMarkerAlt style={{ color: '#60a5fa', marginRight: '12px', fontSize: '16px' }} />
                          <span>{edu.location}</span>
                        </div>
                      )}
                      {edu.gpa && (
                        <div style={styles.infoItem}>
                          <FaStar style={{ color: '#fbbf24', marginRight: '12px', fontSize: '16px' }} />
                          <span>{edu.gpa}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {edu.stream && (
                  <div style={styles.streamBadge}>
                    <FaLaptopCode />
                    <span>{edu.stream} - {edu.specialization}</span>
                  </div>
                )}

                <p style={styles.description}>{edu.description}</p>

                {edu.grades && (
                  <div style={styles.gradesContainer}>
                    <div style={{ ...styles.infoItem, marginBottom: '10px' }}>
                      <FaStar style={{ color: '#fbbf24', marginRight: '12px', fontSize: '16px' }} />
                      <span style={{ fontWeight: '600', color: '#ffffff' }}>Examination Results</span>
                    </div>
                    <div style={styles.gradeItem}>{edu.grades}</div>
                  </div>
                )}

                {edu.achievements && (
                  <div style={styles.achievementsContainer}>
                    <div style={{ ...styles.infoItem, marginBottom: '10px' }}>
                      <FaStar style={{ color: '#ffffff', marginRight: '12px', fontSize: '16px' }} />
                      <span style={{ fontWeight: '600', color: '#ffffff' }}>Key Achievements</span>
                    </div>
                    {edu.achievements.map((achievement, idx) => (
                      <div key={idx} style={styles.achievementItem}>
                        <span style={{ color: '#60a5fa' }}>•</span>
                        <span>{achievement}</span>
                      </div>
                    ))}
                  </div>
                )}

                {edu.subjects && (
                  <div style={styles.subjectsContainer}>
                    <div style={styles.subjectsTitle}>
                      <FaBook />
                      <span>Key Subjects / Areas</span>
                    </div>
                    <div style={styles.subjectsGrid}>
                      {edu.subjects.map((subject, idx) => (
                        <div 
                          key={idx} 
                          style={styles.subjectBadge}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.background = 'rgba(96, 165, 250, 0.2)';
                            e.currentTarget.style.border = '1px solid rgba(96, 165, 250, 0.5)';
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.background = 'rgba(96, 165, 250, 0.1)';
                            e.currentTarget.style.border = '1px solid rgba(96, 165, 250, 0.3)';
                          }}
                        >
                          {subject}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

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

          .education-card {
            animation: fadeIn 0.6s ease-out forwards;
            opacity: 0;
          }

          ${educationData.map((_, index) => `
            .education-card:nth-child(${index + 1}) {
              animation-delay: ${index * 0.1}s;
            }
          `).join('')}

          @media (min-width: 768px) {
            .timeline-line {
              display: block !important;
            }
            
            .timeline-item {
              width: 45% !important;
            }
            
            .timeline-item:nth-child(odd) {
              margin-left: 55% !important;
            }
            
            .timeline-item:nth-child(even) {
              margin-right: 55% !important;
            }
          }

          @media (min-width: 1024px) {
            .timeline-item {
              width: 40% !important;
            }
            
            .timeline-item:nth-child(odd) {
              margin-left: 60% !important;
            }
            
            .timeline-item:nth-child(even) {
              margin-right: 60% !important;
            }
          }
        `}
      </style>
    </section>
  );
};

export default Education;