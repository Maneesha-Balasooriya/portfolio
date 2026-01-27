import React, { useState } from 'react';
import { FaGithub, FaExternalLinkAlt, FaReact, FaPython, FaJava, FaPhp, FaCss3Alt, FaDatabase, FaCode } from 'react-icons/fa';

const Projects = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const projects = [
    {
      id: 1,
      title: "Selon Tour Mate",
      description: "Modern tourism-focused web application for exploring destinations and planning trips with personalized recommendations.",
      tech: ["React.js", "JavaScript", "CSS"],
      icon: <FaReact style={{ color: '#61dafb' }} />,
      category: "web",
      status: "In Progress"
    },
    {
      id: 2,
      title: "Vidaswin Educational Institute Website",
      description: "Full-stack official website showcasing courses, teachers, and academic achievements.",
      tech: ["Full Stack", "React", "Node.js"],
      icon: <FaReact style={{ color: '#61dafb' }} />,
      category: "web",
      status: "In Progress"
    },
    {
      id: 3,
      title: "eAquaSL",
      description: "Django-based web application digitizing Sri Lanka's ornamental fish farming license process.",
      tech: ["Django", "PostgreSQL", "Python"],
      icon: <FaPython style={{ color: '#3776ab' }} />,
      category: "web",
      status: "Completed"
    },
    {
      id: 4,
      title: "Hotel Reservation Management System",
      description: "Secure PostgreSQL database system with Row-Level Security for managing reservations and payments.",
      tech: ["PostgreSQL", "Database", "Security"],
      icon: <FaDatabase style={{ color: '#336791' }} />,
      category: "database",
      status: "Completed"
    },
    {
      id: 5,
      title: "Learning Management System",
      description: "C# desktop application functioning as a comprehensive LMS with full CRUD operations.",
      tech: ["C#", ".NET", "Desktop"],
      icon: <FaJava style={{ color: '#007396' }} />,
      category: "desktop",
      status: "Completed"
    },
    {
      id: 6,
      title: "Interior Management System",
      description: "Laravel-based web system for interior design management with approval workflows.",
      tech: ["Laravel", "PHP", "JavaScript"],
      icon: <FaPhp style={{ color: '#777BB4' }} />,
      category: "web",
      status: "Completed"
    },
    {
      id: 7,
      title: "Admin Panel",
      description: "Robust Java-based Admin Panel interface for managing core application data with CRUD operations.",
      tech: ["Java", "Swing", "Desktop"],
      icon: <FaJava style={{ color: '#007396' }} />,
      category: "desktop",
      status: "Completed"
    },
    {
      id: 8,
      title: "MB Homelands",
      description: "Front-end website for searching available lands using HTML, CSS, and JavaScript.",
      tech: ["HTML", "CSS", "JavaScript"],
      icon: <FaCss3Alt style={{ color: '#264de4' }} />,
      category: "web",
      status: "Completed"
    },
    {
      id: 9,
      title: "Clinical Management System",
      description: "C++ desktop application for managing patient records, appointments, and hospital operations.",
      tech: ["C++", "Desktop", "Management"],
      icon: <FaCode style={{ color: '#00599c' }} />,
      category: "desktop",
      status: "Completed"
    },
    {
      id: 10,
      title: "IT Club Resources Hub",
      description: "Responsive frontend website providing educational resources with modern CSS.",
      tech: ["HTML", "CSS", "JavaScript"],
      icon: <FaCss3Alt style={{ color: '#38b2ac' }} />,
      category: "web",
      status: "Completed"
    }
  ];

  const categories = [
    { id: 'all', name: 'All Projects' },
    { id: 'web', name: 'Web Applications' },
    { id: 'desktop', name: 'Desktop Applications' },
    { id: 'database', name: 'Database Systems' }
  ];

  const filteredProjects = selectedCategory === 'all' 
    ? projects 
    : projects.filter(project => project.category === selectedCategory);

  const styles = {
    section: {
      padding: '80px 0',
      opacity: 0,
      transform: 'translateY(20px)',
      animation: 'fadeIn 1s ease-out forwards'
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
    filterContainer: {
      display: 'flex',
      justifyContent: 'center',
      flexWrap: 'wrap',
      gap: '16px',
      marginBottom: '48px'
    },
    filterButton: {
      padding: '8px 24px',
      borderRadius: '50px',
      border: 'none',
      background: 'rgba(255, 255, 255, 0.1)',
      backdropFilter: 'blur(10px)',
      color: 'rgba(255, 255, 255, 0.9)',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      fontSize: '14px',
      fontWeight: '500'
    },
    filterButtonActive: {
      background: 'rgba(255, 255, 255, 0.2)',
      color: '#ffffff',
      border: '1px solid rgba(255, 255, 255, 0.3)'
    },
    gridContainer: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
      gap: '24px'
    },
    projectCard: {
      background: 'rgba(255, 255, 255, 0.05)',
      backdropFilter: 'blur(10px)',
      border: '1px solid rgba(255, 255, 255, 0.1)',
      borderRadius: '16px',
      overflow: 'hidden',
      transition: 'all 0.3s ease',
      padding: '24px'
    },
    cardHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      marginBottom: '16px'
    },
    cardIcon: {
      width: '48px',
      height: '48px',
      borderRadius: '12px',
      background: 'rgba(255, 255, 255, 0.1)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      border: '1px solid rgba(255, 255, 255, 0.2)'
    },
    statusBadge: {
      padding: '4px 12px',
      borderRadius: '20px',
      fontSize: '12px',
      fontWeight: '600'
    },
    statusCompleted: {
      background: 'rgba(255, 255, 255, 0.1)',
      color: '#ffffff',
      border: '1px solid rgba(255, 255, 255, 0.2)'
    },
    statusInProgress: {
      background: 'rgba(255, 255, 255, 0.1)',
      color: '#fbbf24',
      border: '1px solid rgba(255, 255, 255, 0.2)'
    },
    projectTitle: {
      fontSize: '20px',
      fontWeight: '600',
      marginBottom: '12px',
      color: '#ffffff',
      transition: 'all 0.3s ease'
    },
    projectDescription: {
      color: 'rgba(255, 255, 255, 0.7)',
      marginBottom: '24px',
      fontSize: '14px',
      lineHeight: '1.6'
    },
    techContainer: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: '8px',
      marginBottom: '24px'
    },
    techTag: {
      padding: '4px 12px',
      borderRadius: '20px',
      fontSize: '12px',
      background: 'rgba(255, 255, 255, 0.1)',
      color: 'rgba(255, 255, 255, 0.9)',
      border: '1px solid rgba(255, 255, 255, 0.2)'
    },
    cardFooter: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingTop: '16px',
      borderTop: '1px solid rgba(255, 255, 255, 0.1)'
    },
    detailsButton: {
      background: 'none',
      border: 'none',
      color: 'rgba(255, 255, 255, 0.9)',
      fontSize: '14px',
      cursor: 'pointer',
      padding: '8px 0',
      transition: 'all 0.3s ease'
    },
    iconButtons: {
      display: 'flex',
      gap: '12px'
    },
    iconButton: {
      padding: '8px',
      borderRadius: '8px',
      background: 'rgba(255, 255, 255, 0.05)',
      border: '1px solid rgba(255, 255, 255, 0.1)',
      color: 'rgba(255, 255, 255, 0.9)',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      transition: 'all 0.3s ease'
    }
  };

  return (
    <section id="projects" style={styles.section}>
      <div style={styles.container}>
        <div style={styles.textCenter}>
          <h2 style={styles.title}>
            Projects
          </h2>
          <div style={styles.titleLine}></div>
          <p style={styles.subtitle}>
            A showcase of my academic and personal projects
          </p>
        </div>

        {/* Filter Buttons */}
        <div style={styles.filterContainer}>
          {categories.map(category => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              style={{
                ...styles.filterButton,
                ...(selectedCategory === category.id && styles.filterButtonActive)
              }}
              onMouseEnter={(e) => {
                if (selectedCategory !== category.id) {
                  e.currentTarget.style.background = 'rgba(255, 255, 255, 0.15)';
                  e.currentTarget.style.color = '#ffffff';
                }
              }}
              onMouseLeave={(e) => {
                if (selectedCategory !== category.id) {
                  e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
                  e.currentTarget.style.color = 'rgba(255, 255, 255, 0.9)';
                }
              }}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div style={styles.gridContainer}>
          {filteredProjects.map(project => (
            <div
              key={project.id}
              style={styles.projectCard}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-10px)';
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.08)';
                e.currentTarget.style.border = '1px solid rgba(255, 255, 255, 0.2)';
                e.currentTarget.style.boxShadow = '0 20px 40px rgba(255, 255, 255, 0.1)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
                e.currentTarget.style.border = '1px solid rgba(255, 255, 255, 0.1)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              <div style={styles.cardHeader}>
                <div style={styles.cardIcon}>
                  {project.icon}
                </div>
                <span style={{
                  ...styles.statusBadge,
                  ...(project.status === 'Completed' 
                    ? styles.statusCompleted 
                    : styles.statusInProgress)
                }}>
                  {project.status}
                </span>
              </div>

              <h3 
                style={styles.projectTitle}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = '#ffffff';
                  e.currentTarget.style.textShadow = '0 0 10px rgba(255, 255, 255, 0.5)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = '#ffffff';
                  e.currentTarget.style.textShadow = 'none';
                }}
              >
                {project.title}
              </h3>
              
              <p style={styles.projectDescription}>
                {project.description}
              </p>

              <div style={styles.techContainer}>
                {project.tech.map((tech, idx) => (
                  <span
                    key={idx}
                    style={styles.techTag}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = 'rgba(255, 255, 255, 0.2)';
                      e.currentTarget.style.color = '#ffffff';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
                      e.currentTarget.style.color = 'rgba(255, 255, 255, 0.9)';
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div style={styles.cardFooter}>
                <button 
                  style={styles.detailsButton}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = '#ffffff';
                    e.currentTarget.style.textShadow = '0 0 10px rgba(255, 255, 255, 0.5)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = 'rgba(255, 255, 255, 0.9)';
                    e.currentTarget.style.textShadow = 'none';
                  }}
                >
                  View Details →
                </button>
                <div style={styles.iconButtons}>
                  <button 
                    style={styles.iconButton}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
                      e.currentTarget.style.border = '1px solid rgba(255, 255, 255, 0.3)';
                      e.currentTarget.style.color = '#ffffff';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
                      e.currentTarget.style.border = '1px solid rgba(255, 255, 255, 0.1)';
                      e.currentTarget.style.color = 'rgba(255, 255, 255, 0.9)';
                    }}
                  >
                    <FaGithub />
                  </button>
                  <button 
                    style={styles.iconButton}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
                      e.currentTarget.style.border = '1px solid rgba(255, 255, 255, 0.3)';
                      e.currentTarget.style.color = '#ffffff';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
                      e.currentTarget.style.border = '1px solid rgba(255, 255, 255, 0.1)';
                      e.currentTarget.style.color = 'rgba(255, 255, 255, 0.9)';
                    }}
                  >
                    <FaExternalLinkAlt />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Add animation keyframes to document */}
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
        `}
      </style>
    </section>
  );
};

export default Projects;