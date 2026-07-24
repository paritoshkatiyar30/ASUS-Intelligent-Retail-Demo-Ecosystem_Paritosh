import React, { useState, useEffect } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { Fingerprint } from 'lucide-react';
import { useCMS } from '../../context/CMSContext';

const RetailLayout = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { content } = useCMS();
  
  // Idle timer logic
  const [isIdle, setIsIdle] = useState(false);
  const idleTimeout = 30000; // 30 seconds for demo purposes

  useEffect(() => {
    let timeoutId;
    
    const resetTimer = () => {
      setIsIdle(false);
      clearTimeout(timeoutId);
      if (location.pathname === '/retail/attractor') {
        navigate('/retail/home');
      }
      timeoutId = setTimeout(() => setIsIdle(true), idleTimeout);
    };

    // Events to reset idle timer
    window.addEventListener('mousemove', resetTimer);
    window.addEventListener('keydown', resetTimer);
    window.addEventListener('click', resetTimer);
    window.addEventListener('touchstart', resetTimer);

    // Initial set
    timeoutId = setTimeout(() => setIsIdle(true), idleTimeout);

    return () => {
      window.removeEventListener('mousemove', resetTimer);
      window.removeEventListener('keydown', resetTimer);
      window.removeEventListener('click', resetTimer);
      window.removeEventListener('touchstart', resetTimer);
      clearTimeout(timeoutId);
    };
  }, [navigate, location.pathname]);

  useEffect(() => {
    if (isIdle && location.pathname !== '/retail/attractor') {
      navigate('/retail/attractor');
    }
  }, [isIdle, location.pathname, navigate]);

  // If we are on the attractor screen, we don't want to show the layout nav
  if (location.pathname === '/retail/attractor') {
    return <Outlet />;
  }

  const activeProduct = content.products.find(p => p.id === content.activeDeviceId) || content.products[0];

  return (
    <div className="app-container retail-app">
      {/* Top Navigation Bar */}
      <header className="retail-header">
        <div className="header-brand">
          <span className="brand-logo">ASUS {activeProduct.name.split('ASUS ')[1]}</span>
        </div>
        <div className="header-badges">
          <span className="badge glass-panel">ChromeOS</span>
          <span className="badge glass-panel">Intel Core i7</span>
        </div>
      </header>

      <main className="main-content">
        <Outlet context={{ product: activeProduct }} />
      </main>

      {/* Bottom Status Bar */}
      <footer className="retail-footer">
        <div className="hardware-insight">
          <span className="label">HARDWARE INSIGHT</span>
          <div className="insights">
            <div className="insight-item">
              <strong>144Hz</strong>
              <span>REFRESH RATE</span>
            </div>
            <div className="insight-item">
              <strong>MIL-STD-810H</strong>
              <span>DURABILITY</span>
            </div>
            <div className="insight-item">
              <strong>10-Hr</strong>
              <span>BATTERY LIFE</span>
            </div>
          </div>
        </div>
        
        <div className="system-status">
          <div className="status-text">
            <span className="label">SYSTEM STATUS</span>
            <span>Device Detected: {activeProduct.id.toUpperCase()} | {activeProduct.specs.memory} | {activeProduct.specs.storage}</span>
          </div>
          <div className="fingerprint-icon">
            <Fingerprint size={24} color="var(--text-accent)" />
          </div>
        </div>
      </footer>

      <style>{`
        .retail-app {
          background: radial-gradient(circle at center, #1a1a24 0%, var(--asus-darker) 100%);
          position: relative;
        }
        
        .retail-header {
          padding: 32px 48px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          z-index: 10;
        }

        .brand-logo {
          font-family: var(--font-display);
          font-size: 1.5rem;
          font-weight: 600;
          letter-spacing: 0.2em;
          text-transform: uppercase;
        }
        
        .header-badges {
          display: flex;
          gap: 16px;
        }
        
        .badge {
          padding: 8px 16px;
          border-radius: var(--radius-full);
          font-size: 0.85rem;
          font-weight: 500;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .retail-footer {
          padding: 32px 48px;
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          z-index: 10;
        }

        .hardware-insight {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .label {
          font-size: 0.7rem;
          color: var(--text-secondary);
          letter-spacing: 0.1em;
          text-transform: uppercase;
        }

        .insights {
          display: flex;
          gap: 32px;
        }

        .insight-item {
          display: flex;
          flex-direction: column;
        }

        .insight-item strong {
          color: var(--text-accent);
          font-size: 1.1rem;
          font-family: var(--font-display);
        }

        .insight-item span {
          font-size: 0.65rem;
          color: var(--text-secondary);
          letter-spacing: 0.05em;
        }

        .system-status {
          display: flex;
          align-items: center;
          gap: 24px;
          text-align: right;
        }

        .status-text {
          display: flex;
          flex-direction: column;
          gap: 4px;
          font-size: 0.8rem;
          color: var(--text-secondary);
        }

        .fingerprint-icon {
          width: 48px;
          height: 48px;
          border-radius: 50%;
          background: rgba(0, 210, 255, 0.1);
          border: 1px solid rgba(0, 210, 255, 0.3);
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 0 15px rgba(0, 210, 255, 0.2);
        }
      `}</style>
    </div>
  );
};

export default RetailLayout;
