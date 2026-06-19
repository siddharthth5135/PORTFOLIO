import React, { useState } from 'react';
import { Cpu, Code, Brain, Database, Layers } from 'lucide-react';

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState(null);

  const skillsData = [
    {
      id: 'genai',
      title: 'Generative AI & Agentic Systems',
      icon: Cpu,
      description: 'Designing autonomous architectures, stateful agent chains, and vectorless retrieval engines.',
      skills: ['RAG', 'Vectorless RAG', 'Agentic AI', 'Multi-Agent Systems', 'MCP', 'LLM Integration', 'LangChain', 'LangGraph']
    },
    {
      id: 'dev',
      title: 'Full-Stack Development',
      icon: Code,
      description: 'Building and scaling web platforms with optimized asset rendering and low latency APIs.',
      skills: ['React.js', 'Node.js', 'Express.js', 'REST APIs', '.NET Core', '.NET MVC', 'HTML', 'CSS']
    },
    {
      id: 'ml',
      title: 'Machine Learning & NLP',
      icon: Brain,
      description: 'Fine-tuning transformer models, semantic search implementation, and OCR document processing.',
      skills: ['NLP', 'Semantic Search', 'Model Fine-Tuning', 'OCR', 'PyTorch', 'TensorFlow', 'Scikit-learn', 'Hugging Face']
    },
    {
      id: 'db',
      title: 'Databases & Environments',
      icon: Database,
      description: 'Optimizing high-traffic schemas, distributed caching, and vector embedding lookups.',
      skills: ['Vector Databases', 'Supabase', 'PostgreSQL', 'MongoDB', 'MySQL', 'Redis', 'Docker', 'Git/GitHub']
    }
  ];

  return (
    <section id="skills" style={{ padding: '6rem 0', position: 'relative', zIndex: 1 }}>
      <div className="container">
        <div style={{ marginBottom: '4rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--primary)', fontFamily: 'var(--font-mono)', fontSize: '0.85rem' }}>
            <Layers size={14} />
            <span>METRICS // SYSTEM_ABILITIES</span>
          </div>
          <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 3rem)' }}>
            TECHNICAL <span className="gradient-text">COMPETENCY</span>
          </h2>
        </div>

        <div 
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '2rem'
          }}
          className="skills-grid"
        >
          {skillsData.map((category) => {
            const Icon = category.icon;
            const isActive = activeCategory === category.id;

            return (
              <div 
                key={category.id}
                className="glass-panel interactive-item"
                onMouseEnter={() => setActiveCategory(category.id)}
                onMouseLeave={() => setActiveCategory(null)}
                style={{
                  padding: '2rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '1.5rem',
                  borderColor: isActive ? 'rgba(0, 240, 255, 0.25)' : 'rgba(255, 255, 255, 0.03)',
                  boxShadow: isActive ? '0 10px 30px -10px rgba(0, 240, 255, 0.15)' : 'none',
                  transform: isActive ? 'translateY(-4px)' : 'translateY(0)'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div 
                    style={{
                      width: '42px',
                      height: '42px',
                      borderRadius: '8px',
                      backgroundColor: isActive ? 'var(--primary-glow)' : 'rgba(255, 255, 255, 0.03)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: isActive ? 'var(--primary)' : 'var(--text-secondary)',
                      transition: 'var(--transition)'
                    }}
                  >
                    <Icon size={22} className={isActive ? 'glow-text-primary' : ''} />
                  </div>
                  <div>
                    <h3 
                      style={{ 
                        fontSize: '1.25rem', 
                        color: isActive ? '#fff' : 'var(--text-primary)',
                        transition: 'var(--transition)'
                      }}
                    >
                      {category.title}
                    </h3>
                  </div>
                </div>

                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.6 }}>
                  {category.description}
                </p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
                  {category.skills.map((skill, idx) => (
                    <span 
                      key={idx}
                      className="interactive"
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.75rem',
                        padding: '0.4rem 0.8rem',
                        borderRadius: '4px',
                        backgroundColor: isActive 
                          ? 'rgba(0, 240, 255, 0.04)' 
                          : 'rgba(255, 255, 255, 0.02)',
                        border: isActive 
                          ? '1px solid rgba(0, 240, 255, 0.15)' 
                          : '1px solid rgba(255, 255, 255, 0.05)',
                        color: isActive ? 'var(--primary)' : 'var(--text-secondary)',
                        transition: 'all 0.2s ease',
                        textShadow: isActive ? '0 0 5px rgba(0, 240, 255, 0.2)' : 'none'
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .skills-grid {
            grid-template-columns: 1fr !important;
            gap: 1.5rem !important;
          }
        }
      `}</style>
    </section>
  );
};

export default Skills;
