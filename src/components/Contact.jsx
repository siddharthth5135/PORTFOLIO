import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Check, Copy } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [copied, setCopied] = useState(false);
  const [sending, setSending] = useState(false);
  const [logs, setLogs] = useState([]);

  const copyEmail = () => {
    navigator.clipboard.writeText('siddharththpatel@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setSending(true);
    setLogs((prev) => [...prev, `[${new Date().toLocaleTimeString()}] Connecting to Web3Forms payload gateway...`]);

    // Replace the string below with your Web3Forms Access Key (get one free at web3forms.com)
    const ACCESS_KEY = "9fe4c564-62ee-4cfa-8ab3-9e351e90da9d";

    if (ACCESS_KEY === "YOUR_WEB3FORMS_ACCESS_KEY_HERE" || !ACCESS_KEY) {
      // Fallback to simulation if key is not configured yet
      setTimeout(() => {
        setLogs((prev) => [
          ...prev,
          `[${new Date().toLocaleTimeString()}] WARNING: ACCESS_KEY is unconfigured. Running in SIMULATION mode.`,
          `[${new Date().toLocaleTimeString()}] Authenticating simulated package envelope...`,
          `[${new Date().toLocaleTimeString()}] Message parsed successfully (from: ${formData.email}).`,
          `[${new Date().toLocaleTimeString()}] STATUS code 250: Simulated queue delivery success.`,
          `[${new Date().toLocaleTimeString()}] TIP: Get a free key at web3forms.com and paste it in Contact.jsx to receive real emails!`
        ]);
        setSending(false);
        setFormData({ name: '', email: '', message: '' });
      }, 1200);
      return;
    }

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          name: formData.name,
          email: formData.email,
          message: formData.message,
          subject: `Portfolio Message from ${formData.name}`
        })
      });

      const result = await response.json();

      if (result.success) {
        setLogs((prev) => [
          ...prev,
          `[${new Date().toLocaleTimeString()}] Connection established. Handshake 200 OK.`,
          `[${new Date().toLocaleTimeString()}] Core payload sent successfully to siddharththpatel@gmail.com!`,
          `[${new Date().toLocaleTimeString()}] SMTP delivery status: SUCCESS.`
        ]);
        setFormData({ name: '', email: '', message: '' });
      } else {
        setLogs((prev) => [
          ...prev,
          `[${new Date().toLocaleTimeString()}] GATEWAY FAILURE: ${result.message}`
        ]);
      }
    } catch (error) {
      setLogs((prev) => [
        ...prev,
        `[${new Date().toLocaleTimeString()}] SYSTEM FAILURE: Network transmission failed.`
      ]);
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" style={{ padding: '6rem 0 8rem 0', position: 'relative', zIndex: 1 }}>
      <div className="container">
        {/* Section Title */}
        <div style={{ marginBottom: '4.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--primary)', fontFamily: 'var(--font-mono)', fontSize: '0.85rem' }}>
            <Mail size={14} />
            <span>SOCKET // SEND_INSTRUCTIONS</span>
          </div>
          <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 3rem)' }}>
            CONTACT <span className="gradient-text">NETWORKS</span>
          </h2>
        </div>

        <div 
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1.2fr',
            gap: '3.5rem',
            alignItems: 'start'
          }}
          className="contact-grid"
        >
          {/* Contact Left - Metadata & Status */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <h3 style={{ fontSize: '1.5rem', color: '#fff' }}>SYSTEM ENDPOINTS</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.6 }}>
                Open for collaborations, interesting agentic projects, pipeline engineering, or full-stack software developer opportunities.
              </p>
            </div>

            {/* Endpoints details */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
              {/* Email */}
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <div style={{ width: '38px', height: '38px', borderRadius: '6px', backgroundColor: 'rgba(255, 255, 255, 0.02)', display: 'flex', alignItems: 'center', justifyContainer: 'center', justifyContent: 'center', color: 'var(--primary)' }}>
                  <Mail size={18} />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>SMTP_ADDRESS</span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ fontSize: '0.925rem', color: 'var(--text-primary)' }}>siddharththpatel@gmail.com</span>
                    <button 
                      onClick={copyEmail}
                      className="interactive"
                      style={{ 
                        background: 'transparent', 
                        border: 'none', 
                        color: 'var(--primary)', 
                        display: 'flex', 
                        alignItems: 'center', 
                        gap: '4px',
                        fontSize: '0.75rem',
                        fontFamily: 'var(--font-mono)'
                      }}
                    >
                      {copied ? <Check size={12} /> : <Copy size={12} />}
                      <span>{copied ? 'COPIED' : 'COPY'}</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Phone */}
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <div style={{ width: '38px', height: '38px', borderRadius: '6px', backgroundColor: 'rgba(255, 255, 255, 0.02)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)' }}>
                  <Phone size={18} />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>CONNECTION_LINE</span>
                  <span style={{ fontSize: '0.925rem', color: 'var(--text-primary)' }}>+91 7874405979</span>
                </div>
              </div>

              {/* Location */}
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <div style={{ width: '38px', height: '38px', borderRadius: '6px', backgroundColor: 'rgba(255, 255, 255, 0.02)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)' }}>
                  <MapPin size={18} />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>NODE_LOCATION</span>
                  <span style={{ fontSize: '0.925rem', color: 'var(--text-primary)' }}>Ahmedabad, India</span>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Right - Command Payload Sender */}
          <div className="glass-panel" style={{ padding: '2rem' }}>
            <h3 style={{ fontSize: '1.25rem', color: '#fff', marginBottom: '1.5rem', fontFamily: 'var(--font-display)' }}>
              TRANSMIT PAYLOAD
            </h3>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <label style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                  SENDER_NAME
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="e.g. HAL 9000"
                  required
                  className="interactive"
                  style={{
                    padding: '0.75rem',
                    borderRadius: '6px',
                    backgroundColor: 'rgba(5, 8, 17, 0.5)',
                    border: '1px solid rgba(255, 255, 255, 0.05)',
                    color: '#fff',
                    outline: 'none',
                    fontSize: '0.9rem',
                    transition: 'var(--transition)'
                  }}
                  onFocus={(e) => e.target.style.borderColor = 'var(--primary)'}
                  onBlur={(e) => e.target.style.borderColor = 'rgba(255, 255, 255, 0.05)'}
                />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <label style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                  REPLY_MAILBOX
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="e.g. client@neuralnet.org"
                  required
                  className="interactive"
                  style={{
                    padding: '0.75rem',
                    borderRadius: '6px',
                    backgroundColor: 'rgba(5, 8, 17, 0.5)',
                    border: '1px solid rgba(255, 255, 255, 0.05)',
                    color: '#fff',
                    outline: 'none',
                    fontSize: '0.9rem',
                    transition: 'var(--transition)'
                  }}
                  onFocus={(e) => e.target.style.borderColor = 'var(--primary)'}
                  onBlur={(e) => e.target.style.borderColor = 'rgba(255, 255, 255, 0.05)'}
                />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <label style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                  TRANSMISSION_BODY
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Enter message logs..."
                  rows={4}
                  required
                  className="interactive"
                  style={{
                    padding: '0.75rem',
                    borderRadius: '6px',
                    backgroundColor: 'rgba(5, 8, 17, 0.5)',
                    border: '1px solid rgba(255, 255, 255, 0.05)',
                    color: '#fff',
                    outline: 'none',
                    fontSize: '0.9rem',
                    fontFamily: 'var(--font-body)',
                    resize: 'none',
                    transition: 'var(--transition)'
                  }}
                  onFocus={(e) => e.target.style.borderColor = 'var(--primary)'}
                  onBlur={(e) => e.target.style.borderColor = 'rgba(255, 255, 255, 0.05)'}
                />
              </div>

              <button
                type="submit"
                disabled={sending}
                className="interactive"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  padding: '0.75rem',
                  borderRadius: '6px',
                  backgroundColor: 'var(--primary)',
                  color: '#050811',
                  border: 'none',
                  fontWeight: 600,
                  fontSize: '0.9rem',
                  transition: 'var(--transition)',
                  opacity: sending ? 0.7 : 1
                }}
              >
                {sending ? (
                  <span>TRANSMITTING...</span>
                ) : (
                  <>
                    <Send size={16} />
                    <span>LAUNCH_ENVELOPE()</span>
                  </>
                )}
              </button>
            </form>

            {/* Simulated server logs */}
            {logs.length > 0 && (
              <div 
                style={{ 
                  marginTop: '1.5rem', 
                  padding: '1rem', 
                  backgroundColor: 'rgba(5, 8, 17, 0.8)', 
                  border: '1px solid rgba(0, 240, 255, 0.15)',
                  borderRadius: '6px',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.75rem',
                  color: 'var(--primary)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '4px'
                }}
              >
                {logs.map((log, lIdx) => (
                  <div key={lIdx}>{log}</div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .contact-grid {
            grid-template-columns: 1fr !important;
            gap: 2.5rem !important;
          }
        }
      `}</style>
    </section>
  );
};

export default Contact;
