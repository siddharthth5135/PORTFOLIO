import React, { useState, useEffect } from 'react';
import ThreeBackground from './components/ThreeBackground';
import CustomCursor from './components/CustomCursor';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Contact from './components/Contact';
import { Menu, X, Terminal, Cpu } from 'lucide-react';

function App() {
  const [booting, setBooting] = useState(true);
  const [bootProgress, setBootProgress] = useState(0);
  const [bootLogs, setBootLogs] = useState([]);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Boot sequence animation
  useEffect(() => {
    const logs = [
      'NEXUS CORE v1.0.0 HOST BOOT...',
      'SYSTEM SETUP: DETECTING WEBGL CAPABILITY... YES',
      'COMPILING SHADER: ConstellationFieldShader.glsl... SUCCESS',
      'LOAD_COMPONENTS: Hero.jsx, Terminal.jsx, Skills.jsx... OK',
      'RESOLVING DATABASE CONNECTIONS: supabasedb://siddharth-portfolio... ESTABLISHED',
      'SYSTEM DIAGNOSTICS: NOMINAL.',
      'NEURAL AGENT: ANTIGRAVITY INITIALIZED.',
      'LAUNCHING PROFILE INTERFACE...'
    ];

    let logIdx = 0;
    const logInterval = setInterval(() => {
      if (logIdx < logs.length) {
        setBootLogs((prev) => [...prev, `[${new Date().toLocaleTimeString()}] ${logs[logIdx]}`]);
        logIdx++;
      }
    }, 300);

    const progressInterval = setInterval(() => {
      setBootProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          clearInterval(logInterval);
          setTimeout(() => setBooting(false), 500);
          return 100;
        }
        return prev + 4;
      });
    }, 100);

    return () => {
      clearInterval(progressInterval);
      clearInterval(logInterval);
    };
  }, []);

  // Scroll progress tracker
  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        const scrolled = (window.scrollY / totalScroll) * 100;
        setScrollProgress(scrolled);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (booting) {
    return (
      <div 
        style={{
          height: '100vh',
          width: '100vw',
          backgroundColor: '#050811',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: 'var(--font-mono)',
          padding: '2rem',
          boxSizing: 'border-box',
          overflow: 'hidden',
          position: 'relative'
        }}
        className="scanlines"
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', width: '100%', maxWidth: '600px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--primary)' }}>
            <Cpu className="glow-text-primary" size={24} />
            <span style={{ fontSize: '1.2rem', fontWeight: 'bold', letterSpacing: '0.1em' }}>SIDDHARTH.NEXUS BOOT_</span>
          </div>

          {/* Simulated System logs */}
          <div 
            style={{
              height: '200px',
              backgroundColor: 'rgba(0, 0, 0, 0.5)',
              border: '1px solid rgba(0, 240, 255, 0.1)',
              borderRadius: '6px',
              padding: '1rem',
              overflowY: 'auto',
              display: 'flex',
              flexDirection: 'column',
              gap: '6px',
              fontSize: '0.75rem',
              color: 'var(--text-secondary)'
            }}
          >
            {bootLogs.map((log, idx) => (
              <div key={idx}>{log}</div>
            ))}
          </div>

          {/* Loading bar */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--primary)' }}>
              <span>LOADING NEURAL SHARDS...</span>
              <span>{bootProgress}%</span>
            </div>
            <div style={{ width: '100%', height: '4px', backgroundColor: 'rgba(255, 255, 255, 0.05)', borderRadius: '2px', overflow: 'hidden' }}>
              <div 
                style={{ 
                  width: `${bootProgress}%`, 
                  height: '100%', 
                  backgroundColor: 'var(--primary)',
                  boxShadow: '0 0 10px var(--primary)',
                  transition: 'width 0.1s linear'
                }} 
              />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <ThreeBackground />
      <CustomCursor />

      {/* Scroll Progress Bar */}
      <div 
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: `${scrollProgress}%`,
          height: '3px',
          backgroundColor: 'var(--primary)',
          boxShadow: '0 0 8px var(--primary)',
          zIndex: 1000,
          transition: 'width 0.1s ease-out'
        }}
      />

      {/* Cybernetic Navigation Header */}
      <header 
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          zIndex: 100,
          backgroundColor: 'rgba(5, 8, 17, 0.8)',
          backdropFilter: 'blur(10px)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.03)'
        }}
      >
        <div 
          className="container"
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            height: '4.5rem'
          }}
        >
          <a 
            href="#" 
            className="interactive"
            style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '8px', 
              textDecoration: 'none',
              color: '#fff',
              fontFamily: 'var(--font-mono)',
              fontWeight: 'bold',
              fontSize: '1rem',
              letterSpacing: '0.1em'
            }}
          >
            <Terminal size={18} style={{ color: 'var(--primary)' }} />
            <span>SIDDHARTH.<span className="gradient-text">NEXUS</span></span>
          </a>

          {/* Desktop Nav */}
          <nav className="desktop-nav" style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
            <a href="#skills" className="interactive nav-link">ABILITIES</a>
            <a href="#experience" className="interactive nav-link">CAREER_LOGS</a>
            <a href="#projects" className="interactive nav-link">DEPLOYMENTS</a>
            <a 
              href="#contact" 
              className="interactive"
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.8rem',
                color: '#050811',
                backgroundColor: 'var(--primary)',
                padding: '0.4rem 1rem',
                borderRadius: '4px',
                textDecoration: 'none',
                fontWeight: 600,
                boxShadow: '0 4px 14px -4px var(--primary)'
              }}
            >
              ESTABLISH_SOCKET();
            </a>
          </nav>

          {/* Mobile menu trigger */}
          <button 
            className="interactive mobile-menu-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            style={{
              display: 'none',
              background: 'transparent',
              border: 'none',
              color: '#fff'
            }}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Mobile nav drawer */}
      {mobileMenuOpen && (
        <div 
          style={{
            position: 'fixed',
            top: '4.5rem',
            left: 0,
            width: '100%',
            backgroundColor: 'rgba(5, 8, 17, 0.95)',
            backdropFilter: 'blur(20px)',
            borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
            zIndex: 99,
            display: 'flex',
            flexDirection: 'column',
            padding: '2rem',
            gap: '1.5rem',
            fontFamily: 'var(--font-mono)'
          }}
        >
          <a href="#skills" onClick={() => setMobileMenuOpen(false)} style={{ color: 'var(--text-primary)', textDecoration: 'none' }}>ABILITIES</a>
          <a href="#experience" onClick={() => setMobileMenuOpen(false)} style={{ color: 'var(--text-primary)', textDecoration: 'none' }}>CAREER_LOGS</a>
          <a href="#projects" onClick={() => setMobileMenuOpen(false)} style={{ color: 'var(--text-primary)', textDecoration: 'none' }}>DEPLOYMENTS</a>
          <a 
            href="#contact" 
            onClick={() => setMobileMenuOpen(false)}
            style={{
              color: 'var(--primary)',
              textDecoration: 'none',
              border: '1px solid var(--primary)',
              padding: '0.5rem 1rem',
              borderRadius: '4px',
              textAlign: 'center'
            }}
          >
            ESTABLISH_SOCKET();
          </a>
        </div>
      )}

      {/* Main Sections */}
      <main>
        <Hero />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </main>

      {/* Cybernetic Footer */}
      <footer 
        style={{
          borderTop: '1px solid rgba(255, 255, 255, 0.03)',
          backgroundColor: 'rgba(5, 8, 17, 0.6)',
          padding: '2.5rem 0',
          position: 'relative',
          zIndex: 1,
          fontFamily: 'var(--font-mono)',
          fontSize: '0.75rem',
          color: 'var(--text-secondary)'
        }}
      >
        <div 
          className="container"
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '1.5rem'
          }}
        >
          <div>
            &copy; 2026 SIDDHARTH PATEL. CORES NOMINAL.
          </div>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            <span>SECURE: SHA-256</span>
            <span>SHARDS: 120_PARTICLES</span>
            <span>NODE_GEC_CE</span>
          </div>
        </div>
      </footer>

      {styleTag}
    </>
  );
}

// Styling for nav links
const styleTag = (
  <style>{`
    .nav-link {
      font-family: var(--font-mono);
      font-size: 0.8rem;
      color: var(--text-secondary);
      text-decoration: none;
      transition: var(--transition);
      letter-spacing: 0.05em;
      position: relative;
    }
    .nav-link::after {
      content: '';
      position: absolute;
      width: 0;
      height: 1px;
      bottom: -4px;
      left: 0;
      background-color: var(--primary);
      transition: var(--transition);
    }
    .nav-link:hover {
      color: var(--primary);
    }
    .nav-link:hover::after {
      width: 100%;
    }
    
    @media (max-width: 768px) {
      .desktop-nav {
        display: none !important;
      }
      .mobile-menu-btn {
        display: block !important;
      }
    }
  `}</style>
);

export default App;
