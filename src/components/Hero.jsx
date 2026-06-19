import React, { useState, useEffect } from 'react';
import Terminal from './Terminal';
import { Terminal as TerminalIcon, Mail } from 'lucide-react';

const GithubIcon = (props) => (
  <svg
    viewBox="0 0 24 24"
    width="20"
    height="20"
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

const LinkedinIcon = (props) => (
  <svg
    viewBox="0 0 24 24"
    width="20"
    height="20"
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);


const Hero = () => {
  const titles = [
    'Generative AI Specialist',
    'Multi-Agent System Orchestrator',
    'Full-Stack Developer',
    'Machine Learning Engineer'
  ];

  const [currentTitleIdx, setCurrentTitleIdx] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timer;
    const currentTitle = titles[currentTitleIdx];
    const typingSpeed = isDeleting ? 30 : 75;

    if (!isDeleting && displayText === currentTitle) {
      // Pause before deleting
      timer = setTimeout(() => setIsDeleting(true), 2500);
    } else if (isDeleting && displayText === '') {
      setIsDeleting(false);
      setCurrentTitleIdx((prev) => (prev + 1) % titles.length);
    } else {
      timer = setTimeout(() => {
        setDisplayText(
          isDeleting
            ? currentTitle.substring(0, displayText.length - 1)
            : currentTitle.substring(0, displayText.length + 1)
        );
      }, typingSpeed);
    }

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, currentTitleIdx]);

  return (
    <section 
      style={{
        minHeight: '85vh',
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        zIndex: 1,
        paddingTop: '6rem',
        paddingBottom: '3rem'
      }}
    >
      <div className="container" style={{ width: '100%' }}>
        <div 
          style={{
            display: 'grid',
            gridTemplateColumns: '1.2fr 1fr',
            gap: '3rem',
            alignItems: 'center'
          }}
          className="hero-grid"
        >
          {/* Hero Left Content */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div 
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                fontFamily: 'var(--font-mono)',
                color: 'var(--primary)',
                fontSize: '0.85rem',
                letterSpacing: '0.1em'
              }}
            >
              <TerminalIcon size={14} className="glow-text-primary" />
              <span>SYSTEM: ONLINE_</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <h1 
                style={{ 
                  fontSize: 'clamp(2.5rem, 5vw, 4.5rem)', 
                  lineHeight: 1.1,
                  fontWeight: 800
                }}
              >
                SIDDHARTH <br />
                <span className="gradient-text">PATEL</span>
              </h1>
              
              <div 
                style={{ 
                  fontFamily: 'var(--font-mono)', 
                  fontSize: 'clamp(1rem, 2vw, 1.35rem)', 
                  color: 'var(--text-secondary)',
                  height: '2.5rem',
                  display: 'flex',
                  alignItems: 'center'
                }}
              >
                <span>&gt; {displayText}</span>
                <span 
                  style={{ 
                    width: '3px', 
                    height: '1.2em', 
                    backgroundColor: 'var(--primary)', 
                    marginLeft: '4px',
                    animation: 'pulse 0.8s infinite alternate'
                  }}
                />
              </div>
            </div>

            <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', maxWidth: '520px', lineHeight: 1.7 }}>
              Building next-generation full-stack platforms and AI agents. Experienced in fine-tuning, vectorless document search, and scalable cloud systems.
            </p>

            {/* Social Grid */}
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
              <a 
                href="https://github.com/siddharthth5135" 
                target="_blank" 
                rel="noreferrer"
                className="glass-panel interactive"
                style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center', 
                  width: '42px', 
                  height: '42px',
                  borderRadius: '50%',
                  color: 'var(--text-primary)'
                }}
              >
                <GithubIcon />
              </a>
              <a 
                href="https://www.linkedin.com/in/siddharthpatel5135/" 
                target="_blank" 
                rel="noreferrer"
                className="glass-panel interactive"
                style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center', 
                  width: '42px', 
                  height: '42px',
                  borderRadius: '50%',
                  color: 'var(--text-primary)'
                }}
              >
                <LinkedinIcon />
              </a>
              <a 
                href="mailto:siddharththpatel@gmail.com" 
                className="glass-panel interactive"
                style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center', 
                  width: '42px', 
                  height: '42px',
                  borderRadius: '50%',
                  color: 'var(--text-primary)'
                }}
              >
                <Mail size={20} />
              </a>

              <a 
                href="#projects" 
                className="interactive"
                style={{
                  color: 'var(--primary)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.85rem',
                  textDecoration: 'none',
                  borderBottom: '2px solid var(--primary-glow-strong)',
                  paddingBottom: '2px',
                  transition: 'var(--transition)'
                }}
              >
                COMPILE_PORTFOLIO();
              </a>
              <a 
                href="https://drive.google.com/file/d/1wUk9GVORbQC57DxZfwhJbfcL4acbvWGt/view?usp=sharing" 
                target="_blank"
                rel="noreferrer"
                className="interactive"
                style={{
                  color: 'var(--secondary)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.85rem',
                  textDecoration: 'none',
                  borderBottom: '2px solid var(--secondary-glow-strong)',
                  paddingBottom: '2px',
                  transition: 'var(--transition)'
                }}
              >
                View Resume
              </a>
            </div>
          </div>

          {/* Hero Right Content - Terminal */}
          <div style={{ width: '100%' }}>
            <Terminal />
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 868px) {
          .hero-grid {
            grid-template-columns: 1fr !important;
            gap: 2.5rem !important;
          }
        }
      `}</style>
    </section>
  );
};

export default Hero;
