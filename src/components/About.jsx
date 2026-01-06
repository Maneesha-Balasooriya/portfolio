// src/components/About.jsx
import React from 'react';
import { FaBullseye, FaLightbulb, FaUsers, FaRocket } from 'react-icons/fa';

const About = () => {
  return (
    <section id="about" className="section animate-fade-in">
      <div className="container">
        <div className="text-center" style={{ marginBottom: '4rem' }}>
          <h2 className="section-title">
            <span className="gradient-text">About Me</span>
          </h2>
          <div className="title-line"></div>
          <p className="section-subtitle">
            Get to know more about my career objectives and what drives me
          </p>
        </div>

        <div className="grid grid-cols-2" style={{ gap: '3rem', alignItems: 'center' }}>
          {/* Left Side - Career Objective */}
          <div className="card">
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '1.5rem' }}>
              <div style={{
                width: '48px',
                height: '48px',
                borderRadius: '50%',
                background: 'linear-gradient(45deg, #8b5cf6, #3b82f6)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginRight: '1rem'
              }}>
                <FaBullseye style={{ fontSize: '1.5rem' }} />
              </div>
              <h3 style={{ fontSize: '1.75rem', fontWeight: '700' }}>Career Objective</h3>
            </div>
            <p style={{
              color: 'rgba(255, 255, 255, 0.8)',
              lineHeight: '1.8',
              fontSize: '1.1rem'
            }}>
              Motivated Software Engineering undergraduate at Lanka Nippon BizTech Institute 
              with a strong foundation in IT, programming and project management. Passionate 
              about creative problem-solving, teamwork and delivering innovative, well-planned 
              solutions aligned with business goals. Eager to grow and contribute effectively 
              within the dynamic IT industry.
            </p>
          </div>

          {/* Right Side - Key Strengths */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div className="card">
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: '1rem' }}>
                <FaLightbulb style={{ fontSize: '1.5rem', color: '#fbbf24', marginRight: '1rem' }} />
                <h4 style={{ fontSize: '1.25rem', fontWeight: '600' }}>Innovative Thinking</h4>
              </div>
              <p style={{ color: 'rgba(255, 255, 255, 0.7)' }}>
                Passionate about creating novel solutions to complex problems through creative approaches.
              </p>
            </div>

            <div className="card">
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: '1rem' }}>
                <FaUsers style={{ fontSize: '1.5rem', color: '#10b981', marginRight: '1rem' }} />
                <h4 style={{ fontSize: '1.25rem', fontWeight: '600' }}>Team Collaboration</h4>
              </div>
              <p style={{ color: 'rgba(255, 255, 255, 0.7)' }}>
                Strong believer in teamwork and effective communication for project success.
              </p>
            </div>

            <div className="card">
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: '1rem' }}>
                <FaRocket style={{ fontSize: '1.5rem', color: '#ef4444', marginRight: '1rem' }} />
                <h4 style={{ fontSize: '1.25rem', fontWeight: '600' }}>Quick Learning</h4>
              </div>
              <p style={{ color: 'rgba(255, 255, 255, 0.7)' }}>
                Fast learner with ability to quickly adapt to new technologies and methodologies.
              </p>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-4" style={{ gap: '1.5rem', marginTop: '4rem' }}>
          <div className="card text-center">
            <div style={{ fontSize: '3rem', fontWeight: '700', marginBottom: '0.5rem' }} className="gradient-text">10+</div>
            <div style={{ color: 'rgba(255, 255, 255, 0.7)' }}>Projects</div>
          </div>
          <div className="card text-center">
            <div style={{ fontSize: '3rem', fontWeight: '700', marginBottom: '0.5rem' }} className="gradient-text">5+</div>
            <div style={{ color: 'rgba(255, 255, 255, 0.7)' }}>Technologies</div>
          </div>
          <div className="card text-center">
            <div style={{ fontSize: '3rem', fontWeight: '700', marginBottom: '0.5rem' }} className="gradient-text">3.0</div>
            <div style={{ color: 'rgba(255, 255, 255, 0.7)' }}>Current GPA</div>
          </div>
          <div className="card text-center">
            <div style={{ fontSize: '3rem', fontWeight: '700', marginBottom: '0.5rem' }} className="gradient-text">2+</div>
            <div style={{ color: 'rgba(255, 255, 255, 0.7)' }}>Languages</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;