// src/components/Skills.jsx
import React from 'react';
import { FaCode, FaGlobe, FaDatabase, FaLayerGroup, FaTools, FaLanguage } from 'react-icons/fa';

const Skills = () => {
  const technicalSkills = [
    {
      category: "Programming Languages",
      icon: <FaCode />,
      skills: ["Java", "C++", "C#", "Python"],
      color: "linear-gradient(45deg, #8b5cf6, #d946ef)"
    },
    {
      category: "Web Technologies",
      icon: <FaGlobe />,
      skills: ["HTML", "CSS", "JavaScript"],
      color: "linear-gradient(45deg, #3b82f6, #06b6d4)"
    },
    {
      category: "Database",
      icon: <FaDatabase />,
      skills: ["SQL", "PostgreSQL", "MongoDB"],
      color: "linear-gradient(45deg, #10b981, #34d399)"
    },
    {
      category: "Frameworks",
      icon: <FaLayerGroup />,
      skills: ["ASP.NET Core", "React.js", "Bootstrap", "Tailwind CSS", "Laravel", "Django"],
      color: "linear-gradient(45deg, #f97316, #ef4444)"
    },
    {
      category: "IDE",
      icon: <FaTools />,
      skills: ["Visual Code", "Visual Studio", "NetBeans", "Code::Blocks", "Dev-C++"],
      color: "linear-gradient(45deg, #eab308, #f59e0b)"
    }
  ];

  const languages = [
    { name: "English", level: 90, color: "#3b82f6" },
    { name: "Japanese", level: 50, color: "#ef4444" }
  ];

  const softSkills = [
    "Communication Skills",
    "Team Collaboration",
    "Problem Solving",
    "Time Management",
    "Creative Thinking",
    "Adaptability"
  ];

  return (
    <section id="skills" className="section animate-fade-in">
      <div className="container">
        <div className="text-center" style={{ marginBottom: '4rem' }}>
          <h2 className="section-title">
            <span className="gradient-text">Skills</span>
          </h2>
          <div className="title-line"></div>
          <p className="section-subtitle">
            My technical expertise and professional capabilities
          </p>
        </div>

        {/* Technical Skills */}
        <div style={{ marginBottom: '4rem' }}>
          <h3 style={{ fontSize: '1.75rem', fontWeight: '600', marginBottom: '2rem', display: 'flex', alignItems: 'center' }}>
            <FaCode style={{ marginRight: '0.75rem', color: '#8b5cf6' }} />
            Technical Skills
          </h3>
          <div className="grid grid-cols-3" style={{ gap: '1.5rem' }}>
            {technicalSkills.map((skillGroup, index) => (
              <div key={index} className="card">
                <div style={{ display: 'flex', alignItems: 'center', marginBottom: '1rem' }}>
                  <div style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '10px',
                    background: skillGroup.color,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginRight: '0.75rem'
                  }}>
                    {skillGroup.icon}
                  </div>
                  <h4 style={{ fontSize: '1.25rem', fontWeight: '600' }}>{skillGroup.category}</h4>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                  {skillGroup.skills.map((skill, idx) => (
                    <span
                      key={idx}
                      style={{
                        padding: '0.5rem 1rem',
                        borderRadius: '20px',
                        fontSize: '0.875rem',
                        background: 'rgba(255, 255, 255, 0.1)',
                        transition: 'all 0.3s ease'
                      }}
                      className="skill-tag"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Languages & Soft Skills */}
        <div className="grid grid-cols-2" style={{ gap: '2rem' }}>
          {/* Languages */}
          <div>
            <h3 style={{ fontSize: '1.75rem', fontWeight: '600', marginBottom: '1.5rem', display: 'flex', alignItems: 'center' }}>
              <FaLanguage style={{ marginRight: '0.75rem', color: '#10b981' }} />
              Languages
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {languages.map((lang, index) => (
                <div key={index} className="card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                    <span style={{ fontWeight: '600' }}>{lang.name}</span>
                    <span style={{ color: 'rgba(255, 255, 255, 0.6)' }}>{lang.level}%</span>
                  </div>
                  <div style={{ width: '100%', background: 'rgba(255, 255, 255, 0.1)', borderRadius: '4px', height: '8px' }}>
                    <div
                      style={{
                        height: '8px',
                        borderRadius: '4px',
                        background: lang.color,
                        width: `${lang.level}%`,
                        transition: 'width 1s ease'
                      }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Soft Skills */}
          <div>
            <h3 style={{ fontSize: '1.75rem', fontWeight: '600', marginBottom: '1.5rem', display: 'flex', alignItems: 'center' }}>
              <FaGlobe style={{ marginRight: '0.75rem', color: '#eab308' }} />
              Soft Skills
            </h3>
            <div className="grid grid-cols-2" style={{ gap: '1rem' }}>
              {softSkills.map((skill, index) => (
                <div
                  key={index}
                  className="card"
                  style={{ textAlign: 'center', padding: '1.5rem' }}
                >
                  <div style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '50%',
                    background: 'linear-gradient(45deg, rgba(139, 92, 246, 0.2), rgba(59, 130, 246, 0.2))',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 1rem',
                    fontSize: '1.25rem'
                  }}>
                    ⭐
                  </div>
                  <span style={{ fontWeight: '500' }}>{skill}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;