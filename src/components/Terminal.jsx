import React, { useState, useRef, useEffect } from 'react';

const Terminal = () => {
  const [history, setHistory] = useState([
    { text: 'SYSTEM BOOT SUCCESSFUL. ALL SENSORS NOMINAL.', type: 'system' },
    { text: "Type 'help' to get a list of available command directives.", type: 'info' }
  ]);
  const [input, setInput] = useState('');
  const terminalEndRef = useRef(null);

  const commands = {
    help: 'List all operational CLI commands.',
    about: 'Display Siddharth\'s core professional profile.',
    skills: 'Display technical competencies matrix.',
    experience: 'Print chronological software development history.',
    projects: 'View high-impact development projects.',
    contact: 'Provide communication link endpoints.',
    hack: 'Initiate a neural connection simulation.',
    clear: 'Clear terminal screen log buffer.'
  };

  const executeCommand = (cmdText) => {
    const trimmed = cmdText.trim().toLowerCase();
    const newHistory = [...history, { text: `visitor@siddharth-nexus:~$ ${cmdText}`, type: 'input' }];

    if (!trimmed) {
      setHistory(newHistory);
      return;
    }

    let response = [];
    switch (trimmed) {
      case 'help':
        response.push({ text: 'AVAILABLE DIRECTIVES:', type: 'system' });
        Object.entries(commands).forEach(([name, desc]) => {
          response.push({ text: `  ${name.padEnd(12)} - ${desc}`, type: 'output' });
        });
        break;
      case 'about':
        response.push(
          { text: 'SIDDHARTH PATEL | Ahmedabad, India', type: 'system' },
          { text: 'Software Developer specializing in Generative AI, Multi-Agent Systems, MERN Stack, and ML Pipelines.', type: 'output' },
          { text: 'Building robust agentic architectures that bridge the gap between high-performance backends and cutting-edge LLM capabilities.', type: 'output' }
        );
        break;
      case 'skills':
        response.push(
          { text: 'TECHNICAL MATRIX:', type: 'system' },
          { text: '  Languages  : Java, Python, JavaScript, HTML, CSS', type: 'output' },
          { text: '  Generative : Agentic AI, Multi-Agent Systems, RAG, MCP, LLM Integration', type: 'output' },
          { text: '  Dev Stack  : React.js, Node.js, Express.js, REST APIs, .NET Core', type: 'output' },
          { text: '  AI/ML      : NLP, Fine-Tuning, Semantic Search, TensorFlow, PyTorch', type: 'output' },
          { text: '  Databases  : Vector Databases, Supabase (PostgreSQL), MongoDB, MySQL', type: 'output' }
        );
        break;
      case 'experience':
        response.push(
          { text: 'WORK LOGS:', type: 'system' },
          { text: '  [2026-Pres] Software Developer @ Sarjen Systems', type: 'output' },
          { text: '              * Scaled full-stack platform features, cut latency by 30%.', type: 'output' },
          { text: '              * Productionized and fine-tuned domain AI chatbots.', type: 'output' },
          { text: '  [2025-2025] MERN Stack Developer @ Curio AI', type: 'output' },
          { text: '              * Optimized React features, reducing page latency by 20%.', type: 'output' },
          { text: '  [2023-2023] Software Engineer @ DJ\'s Outsourcing Pvt. Ltd.', type: 'output' },
          { text: '              * Secure REST APIs (Node, Laravel), decreased backend errors by 30%.', type: 'output' },
          { text: '              * Dynamic MySQL optimization, 25% faster query response.', type: 'output' }
        );
        break;
      case 'projects':
        response.push(
          { text: 'FLAGSHIP PROJECTS:', type: 'system' },
          { text: '  1. Vectorless RAG: PageIndex Architecture', type: 'output' },
          { text: '     - Deterministic RAG (Python, FastAPI, Three.js) replacing vector databases with hierarchical navigation.', type: 'output' },
          { text: '     - URL: github.com/siddharthth5135/RAG_PageIndex', type: 'accent' },
          { text: '  2. TaskForge AI: Multi-Agent System', type: 'output' },
          { text: '     - Production multi-agent orchestration (FastAPI, Redis, Celery, Docker, WebSockets) with autonomous routing.', type: 'output' },
          { text: '     - URL: github.com/siddharthth5135/TaskForge_AI', type: 'accent' }
        );
        break;
      case 'contact':
        response.push(
          { text: 'COMMUNICATIONS CHANNELS:', type: 'system' },
          { text: '  Email    : siddharththpatel@gmail.com', type: 'output' },
          { text: '  Phone    : +91 7874405979', type: 'output' },
          { text: '  GitHub   : github.com/siddharthth5135', type: 'output' },
          { text: '  LinkedIn : linkedin.com/in/siddharthpatel5135', type: 'output' }
        );
        break;
      case 'hack':
        response.push(
          { text: 'INITIALIZING BYPASS CONTROLLER...', type: 'accent' },
          { text: 'CONNECTING TO NEURAL SHARD 8a72d22e-96a7-4949...', type: 'output' },
          { text: 'DECRYPTING VECTOR GRAPH DECK... DONE', type: 'output' },
          { text: 'LLM OVERLORD DETECTED: ANTIGRAVITY AGENT ONLINE.', type: 'system' },
          { text: 'ACCESS GRANTED. SIDDHARTH PATEL HAS 1337 ELITE AI SKILLS.', type: 'accent' }
        );
        break;
      case 'clear':
        setHistory([]);
        setInput('');
        return;
      default:
        response.push({ text: `ERR: Direct command "${trimmed}" not recognized. Type 'help' for diagnostics.`, type: 'error' });
    }

    setHistory([...newHistory, ...response]);
    setInput('');
  };

  useEffect(() => {
    // Scroll to bottom of terminal
    if (terminalEndRef.current) {
      terminalEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [history]);

  const handleSubmit = (e) => {
    e.preventDefault();
    executeCommand(input);
  };

  return (
    <div 
      className="glass-panel scanlines" 
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: '350px',
        width: '100%',
        fontFamily: 'var(--font-mono)',
        fontSize: '0.85rem',
        overflow: 'hidden',
        boxShadow: '0 8px 32px 0 rgba(0, 240, 255, 0.05)',
        border: '1px solid rgba(0, 240, 255, 0.1)'
      }}
    >
      {/* Terminal Title Bar */}
      <div 
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          backgroundColor: 'rgba(5, 8, 17, 0.8)',
          padding: '0.5rem 1rem',
          borderBottom: '1px solid rgba(255, 255, 255, 0.05)'
        }}
      >
        <div style={{ display: 'flex', gap: '6px' }}>
          <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#ff3366' }} />
          <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#a855f7' }} />
          <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#00f0ff' }} />
        </div>
        <div style={{ color: 'var(--text-secondary)', fontSize: '0.75rem', fontWeight: 500 }}>
          bash - siddharth@nexus-shell
        </div>
        <div style={{ width: '30px' }} />
      </div>

      {/* Terminal Content Screen */}
      <div 
        style={{
          flex: 1,
          padding: '1rem',
          overflowY: 'auto',
          display: 'flex',
          flexDirection: 'column',
          gap: '4px'
        }}
      >
        {history.map((line, idx) => {
          let color = 'var(--text-primary)';
          if (line.type === 'system') color = 'var(--primary)';
          else if (line.type === 'accent') color = 'var(--secondary)';
          else if (line.type === 'input') color = '#fff';
          else if (line.type === 'error') color = 'var(--accent)';
          else if (line.type === 'info') color = 'var(--text-secondary)';

          return (
            <div 
              key={idx} 
              style={{ 
                color: color, 
                whiteSpace: 'pre-wrap',
                textShadow: line.type === 'system' || line.type === 'accent' ? `0 0 5px ${color}55` : 'none'
              }}
            >
              {line.text}
            </div>
          );
        })}
        <div ref={terminalEndRef} />
      </div>

      {/* Terminal Input Form */}
      <form 
        onSubmit={handleSubmit}
        style={{
          display: 'flex',
          alignItems: 'center',
          backgroundColor: 'rgba(5, 8, 17, 0.8)',
          padding: '0.5rem 1rem',
          borderTop: '1px solid rgba(255, 255, 255, 0.05)'
        }}
      >
        <span style={{ color: 'var(--primary)', marginRight: '0.5rem', fontWeight: 'bold' }}>visitor@siddharth-nexus:~$</span>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter command directive (e.g., help)..."
          className="interactive"
          style={{
            flex: 1,
            background: 'transparent',
            border: 'none',
            outline: 'none',
            color: '#fff',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.85rem'
          }}
        />
      </form>
    </div>
  );
};

export default Terminal;
