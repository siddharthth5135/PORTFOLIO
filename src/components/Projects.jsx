import React, { useState } from 'react';
import { Terminal, ExternalLink, Network, Settings } from 'lucide-react';

const GithubIcon = (props) => (
  <svg
    viewBox="0 0 24 24"
    width="14"
    height="14"
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
);


const Projects = () => {
  const [hoveredIdx, setHoveredIdx] = useState(null);

  const projectsData = [
    {
      title: 'Vectorless RAG: PageIndex Architecture',
      subtitle: 'DETERMINISTIC RETRIEVAL FRAMEWORK',
      icon: Network,
      description: 'Built a deterministic RAG architecture that replaces vector databases with a hierarchical PageIndex for precise document retrieval, semantic parsing, agentic navigation, and multi-LLM failover orchestration.',
      stats: {
        engine: 'PageIndex v1.2',
        language: 'Python / React',
        retrieval: 'Deterministic',
        viz: 'Three.js WebGL'
      },
      tags: ['FastAPI', 'Python', 'React', 'Three.js', 'Semantic Parsing', 'Failover Orbit'],
      github: 'https://github.com/siddharthth5135/RAG_PageIndex'
    },
    {
      title: 'TaskForge AI: Multi-Agent System',
      subtitle: 'ORCHESTRATION & AUTONOMOUS PIPELINE',
      icon: Settings,
      description: 'Developed a production-grade multi-agent orchestration platform featuring intelligent task routing, contextual memory management, document intelligence pipelines, and autonomous agent coordination.',
      stats: {
        orchestrator: 'Celery / Redis',
        routing: 'Contextual Router',
        channels: 'WebSockets',
        environment: 'Docker / FastAPI'
      },
      tags: ['FastAPI', 'PostgreSQL', 'Redis', 'Celery', 'Docker', 'WebSockets', 'LangGraph'],
      github: 'https://github.com/siddharthth5135/TaskForge_AI'
    }
  ];

  return (
    <section id="projects" style={{ padding: '6rem 0', position: 'relative', zIndex: 1 }}>
      <div className="container">
        {/* Section Title */}
        <div style={{ marginBottom: '4.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--primary)', fontFamily: 'var(--font-mono)', fontSize: '0.85rem' }}>
            <Terminal size={14} />
            <span>DEPLOYMENTS // CODEBASE_REPOS</span>
          </div>
          <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 3rem)' }}>
            FLAGSHIP <span className="gradient-text">PROJECTS</span>
          </h2>
        </div>

        {/* Project Grid */}
        <div 
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '2.5rem'
          }}
          className="projects-grid"
        >
          {projectsData.map((project, idx) => {
            const isHovered = hoveredIdx === idx;
            const ProjectIcon = project.icon;

            return (
              <div 
                key={idx}
                className="glass-panel interactive-item scanlines"
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  padding: 0,
                  overflow: 'hidden',
                  borderColor: isHovered ? 'rgba(168, 85, 247, 0.25)' : 'rgba(255, 255, 255, 0.03)',
                  boxShadow: isHovered ? '0 15px 40px -10px rgba(168, 85, 247, 0.15)' : 'none',
                  transform: isHovered ? 'translateY(-5px)' : 'translateY(0)'
                }}
              >
                {/* Project Header Bar */}
                <div 
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    backgroundColor: 'rgba(5, 8, 17, 0.6)',
                    padding: '0.75rem 1.5rem',
                    borderBottom: '1px solid rgba(255, 255, 255, 0.03)'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <ProjectIcon size={16} style={{ color: isHovered ? 'var(--secondary)' : 'var(--text-secondary)' }} />
                    <span 
                      style={{ 
                        fontFamily: 'var(--font-mono)', 
                        fontSize: '0.7rem', 
                        color: 'var(--text-secondary)',
                        letterSpacing: '0.1em'
                      }}
                    >
                      {project.subtitle}
                    </span>
                  </div>
                  <div 
                    style={{ 
                      width: '6px', 
                      height: '6px', 
                      borderRadius: '50%', 
                      backgroundColor: 'var(--primary)',
                      boxShadow: '0 0 8px var(--primary)'
                    }} 
                  />
                </div>

                {/* Main Body */}
                <div style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.25rem', flex: 1 }}>
                  <h3 
                    style={{ 
                      fontSize: '1.4rem', 
                      color: isHovered ? '#fff' : 'var(--text-primary)',
                      transition: 'var(--transition)'
                    }}
                  >
                    {project.title}
                  </h3>

                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.925rem', lineHeight: 1.6 }}>
                    {project.description}
                  </p>

                  {/* Project Diagnostics Grid */}
                  <div 
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '1fr 1fr',
                      gap: '0.75rem',
                      padding: '1rem',
                      backgroundColor: 'rgba(5, 8, 17, 0.4)',
                      borderRadius: '6px',
                      border: '1px solid rgba(255, 255, 255, 0.02)',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.75rem',
                      color: 'var(--text-secondary)'
                    }}
                  >
                    {Object.entries(project.stats).map(([key, val]) => (
                      <div key={key} style={{ display: 'flex', justifyContent: 'space-between', paddingRight: '0.5rem' }}>
                        <span style={{ color: 'var(--text-muted)' }}>{key}:</span>
                        <span style={{ color: 'var(--primary)' }}>{val}</span>
                      </div>
                    ))}
                  </div>

                  {/* Tech Tags */}
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: 'auto' }}>
                    {project.tags.map((tag, tIdx) => (
                      <span 
                        key={tIdx}
                        style={{
                          fontSize: '0.725rem',
                          padding: '0.2rem 0.6rem',
                          borderRadius: '3px',
                          backgroundColor: 'rgba(168, 85, 247, 0.03)',
                          border: '1px solid rgba(168, 85, 247, 0.08)',
                          color: 'var(--secondary)'
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Footer Action Bar */}
                <div 
                  style={{
                    display: 'flex',
                    borderTop: '1px solid rgba(255, 255, 255, 0.03)',
                    backgroundColor: 'rgba(5, 8, 17, 0.4)'
                  }}
                >
                  <a 
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="interactive"
                    style={{
                      flex: 1,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '8px',
                      padding: '1rem',
                      color: 'var(--text-primary)',
                      textDecoration: 'none',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.8rem',
                      borderRight: '1px solid rgba(255, 255, 255, 0.03)',
                      transition: 'var(--transition)'
                    }}
                    onMouseEnter={(e) => e.target.style.backgroundColor = 'rgba(255,255,255,0.02)'}
                    onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
                  >
                    <GithubIcon />
                    <span>SOURCE_CODE</span>
                  </a>
                  <a 
                    href="#contact"
                    className="interactive"
                    style={{
                      flex: 1,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '8px',
                      padding: '1rem',
                      color: 'var(--primary)',
                      textDecoration: 'none',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.8rem',
                      transition: 'var(--transition)'
                    }}
                    onMouseEnter={(e) => e.target.style.backgroundColor = 'rgba(0, 240, 255, 0.02)'}
                    onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
                  >
                    <ExternalLink size={14} />
                    <span>REQUEST_DEMO</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        @media (max-width: 868px) {
          .projects-grid {
            grid-template-columns: 1fr !important;
            gap: 2rem !important;
          }
        }
      `}</style>
    </section>
  );
};

export default Projects;
