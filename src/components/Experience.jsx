import React, { useState } from 'react';
import { Calendar, Briefcase, ChevronRight } from 'lucide-react';

const Experience = () => {
  const [hoveredIdx, setHoveredIdx] = useState(null);

  const experienceData = [
    {
      role: 'Software Developer',
      company: 'Sarjen Systems',
      location: 'Ahmedabad, GJ',
      period: 'Jan 2026 - Present',
      bullets: [
        'Built and scaled full-stack features for an enterprise Task & Resource Management platform using React.js, .NET Core, and .NET MVC.',
        'Reduced API response latency by 30% and enabled seamless operations across 7+ production-grade enterprise modules.',
        'Fine-tuned and productionized an AI-powered chatbot on domain-specific project data, resolving production-critical failures to sustain high availability.'
      ],
      techs: ['React.js', '.NET Core', '.NET MVC', 'Python', 'AI Chatbots', 'System Scaling']
    },
    {
      role: 'MERN Stack Developer',
      company: 'Curio AI',
      location: 'Ahmedabad, GJ',
      period: 'Sep 2025 - Dec 2025',
      bullets: [
        'Developed full-stack features using React, Node.js, and MongoDB, improving visual feedback and reducing page latency by 20%.',
        'Collaborated in an agile setting using Git/GitHub to support reliable feature delivery and pipeline checks.'
      ],
      techs: ['React', 'Node.js', 'Express', 'MongoDB', 'Git/GitHub']
    },
    {
      role: 'Software Engineer',
      company: 'DJ\'s Outsourcing Pvt. Ltd.',
      location: 'Ahmedabad, GJ',
      period: 'Jun 2023 - Oct 2023',
      bullets: [
        'Implemented secure REST APIs and authentication workflows using Node.js, Express, and Laravel (PHP), reducing backend errors by 30%.',
        'Optimized MySQL query pipelines and refined database schemas, improving data integrity and response times across high-traffic modules by 25%.'
      ],
      techs: ['Node.js', 'Express', 'Laravel', 'PHP', 'MySQL Query Tuning']
    }
  ];

  return (
    <section id="experience" style={{ padding: '6rem 0', position: 'relative', zIndex: 1 }}>
      <div className="container">
        {/* Section Title */}
        <div style={{ marginBottom: '4.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--primary)', fontFamily: 'var(--font-mono)', fontSize: '0.85rem' }}>
            <Briefcase size={14} />
            <span>TRACE // CAREER_LOGS</span>
          </div>
          <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 3rem)' }}>
            PROFESSIONAL <span className="gradient-text">EXPERIENCE</span>
          </h2>
        </div>

        {/* Timeline */}
        <div style={{ position: 'relative', maxWidth: '800px', margin: '0 auto' }}>
          {/* Vertical Track Line */}
          <div 
            style={{
              position: 'absolute',
              left: '20px',
              top: '5px',
              bottom: '5px',
              width: '2px',
              background: 'linear-gradient(180deg, var(--primary) 0%, var(--secondary) 60%, rgba(255, 255, 255, 0.05) 100%)'
            }}
          />

          <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
            {experienceData.map((job, idx) => {
              const isHovered = hoveredIdx === idx;
              const nodeColor = idx === 0 ? 'var(--primary)' : 'var(--secondary)';

              return (
                <div 
                  key={idx}
                  style={{ display: 'flex', gap: '1.5rem', position: 'relative' }}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                >
                  {/* Timeline Pulse Node */}
                  <div 
                    style={{
                      width: '42px',
                      height: '42px',
                      borderRadius: '50%',
                      backgroundColor: 'var(--bg-color)',
                      border: `2px solid ${isHovered ? '#fff' : nodeColor}`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      zIndex: 2,
                      flexShrink: 0,
                      boxShadow: isHovered 
                        ? `0 0 15px ${nodeColor}` 
                        : `0 0 5px ${nodeColor}33`,
                      transition: 'var(--transition)'
                    }}
                  >
                    <div 
                      style={{
                        width: '10px',
                        height: '10px',
                        borderRadius: '50%',
                        backgroundColor: nodeColor,
                        transform: isHovered ? 'scale(1.3)' : 'scale(1)',
                        transition: 'var(--transition)'
                      }}
                    />
                  </div>

                  {/* Timeline Content Card */}
                  <div 
                    className="glass-panel interactive-item"
                    style={{
                      flex: 1,
                      padding: '2rem',
                      borderColor: isHovered ? `${nodeColor}44` : 'rgba(255, 255, 255, 0.03)',
                      transform: isHovered ? 'translateX(8px)' : 'translateX(0)',
                      boxShadow: isHovered ? `0 10px 30px -10px ${nodeColor}1a` : 'none'
                    }}
                  >
                    {/* Header */}
                    <div 
                      style={{
                        display: 'flex',
                        justifyContent: 'between',
                        alignItems: 'start',
                        flexWrap: 'wrap',
                        gap: '1rem',
                        marginBottom: '1.2rem'
                      }}
                    >
                      <div>
                        <h3 style={{ fontSize: '1.35rem', color: '#fff' }}>{job.role}</h3>
                        <span 
                          style={{ 
                            fontSize: '1rem', 
                            color: nodeColor, 
                            fontWeight: 500,
                            textShadow: `0 0 8px ${nodeColor}33`
                          }}
                        >
                          {job.company}
                        </span>
                        <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginLeft: '0.5rem' }}>
                          // {job.location}
                        </span>
                      </div>

                      <div 
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '6px',
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.8rem',
                          color: 'var(--text-secondary)',
                          backgroundColor: 'rgba(255, 255, 255, 0.02)',
                          padding: '0.3rem 0.6rem',
                          borderRadius: '4px',
                          border: '1px solid rgba(255, 255, 255, 0.04)',
                          marginLeft: 'auto'
                        }}
                      >
                        <Calendar size={12} />
                        <span>{job.period}</span>
                      </div>
                    </div>

                    {/* Bullet List */}
                    <ul 
                      style={{ 
                        listStyle: 'none', 
                        display: 'flex', 
                        flexDirection: 'column', 
                        gap: '0.8rem',
                        marginBottom: '1.5rem' 
                      }}
                    >
                      {job.bullets.map((bullet, bIdx) => (
                        <li 
                          key={bIdx}
                          style={{
                            display: 'flex',
                            gap: '8px',
                            color: 'var(--text-secondary)',
                            fontSize: '0.925rem',
                            lineHeight: 1.6
                          }}
                        >
                          <ChevronRight 
                            size={16} 
                            style={{ 
                              color: nodeColor, 
                              flexShrink: 0, 
                              marginTop: '3px' 
                            }} 
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Tech Badges */}
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                      {job.techs.map((tech, tIdx) => (
                        <span
                          key={tIdx}
                          style={{
                            fontFamily: 'var(--font-mono)',
                            fontSize: '0.7rem',
                            padding: '0.2rem 0.6rem',
                            borderRadius: '3px',
                            backgroundColor: 'rgba(255, 255, 255, 0.03)',
                            border: '1px solid rgba(255, 255, 255, 0.05)',
                            color: 'var(--text-primary)'
                          }}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
