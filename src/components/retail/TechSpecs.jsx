import React from 'react';
import { useOutletContext, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { X, Cpu, Monitor, Battery, Wifi } from 'lucide-react';

const TechSpecs = () => {
  const { product } = useOutletContext();
  const navigate = useNavigate();

  return (
    <div className="specs-container">
      <button className="back-btn glass-panel" onClick={() => navigate('/retail/home')}>
        <X size={24} />
      </button>

      <motion.div 
        className="specs-header"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="specs-title">Technical Specifications</h1>
        <p className="specs-subtitle">Precision engineered for peak performance and unparalleled durability.</p>
      </motion.div>

      <div className="specs-grid">
        {/* Performance Card */}
        <motion.div 
          className="spec-card glass-panel col-span-2"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <div className="spec-card-header">
            <Cpu className="spec-icon" />
            <h2>Performance</h2>
          </div>
          <div className="spec-content">
            <div className="spec-item">
              <span className="spec-label">PROCESSOR</span>
              <span className="spec-value">{product.specs.processor}</span>
            </div>
            <div className="spec-item">
              <span className="spec-label">GRAPHICS</span>
              <span className="spec-value">{product.specs.graphics}</span>
            </div>
            <div className="spec-item">
              <span className="spec-label">MEMORY</span>
              <span className="spec-value">{product.specs.memory}</span>
            </div>
            <div className="spec-item">
              <span className="spec-label">STORAGE</span>
              <span className="spec-value">{product.specs.storage}</span>
            </div>
          </div>
        </motion.div>

        {/* Display Card */}
        <motion.div 
          className="spec-card glass-panel"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="spec-card-header">
            <Monitor className="spec-icon" />
            <h2>Display</h2>
          </div>
          <div className="spec-content">
            <div className="spec-item">
              <span className="spec-label">SCREEN</span>
              <span className="spec-value">{product.specs.display}</span>
            </div>
            <img 
              src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=800" 
              alt="Display Visual" 
              className="display-visual-img" 
            />
          </div>
        </motion.div>

        {/* Power & Connectivity Stack */}
        <div className="spec-stack">
          <motion.div 
            className="spec-card glass-panel h-half"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <div className="spec-card-header">
              <Battery className="spec-icon" />
              <h2>Power</h2>
            </div>
            <div className="spec-content">
              <div className="spec-item">
                <span className="spec-label">BATTERY</span>
                <span className="spec-value">{product.specs.battery}</span>
              </div>
            </div>
          </motion.div>

          <motion.div 
            className="spec-card glass-panel h-half"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <div className="spec-card-header">
              <Wifi className="spec-icon" />
              <h2>Connectivity</h2>
            </div>
            <div className="spec-content">
              <div className="spec-item">
                <span className="spec-label">NETWORK</span>
                <span className="spec-value">Wi-Fi 6E (802.11ax) + Bluetooth 5.3</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <style>{`
        .specs-container {
          padding: 80px 48px;
          height: 100%;
          position: relative;
        }

        .back-btn {
          position: absolute;
          top: 40px;
          right: 48px;
          width: 48px;
          height: 48px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          z-index: 10;
        }

        .specs-header {
          margin-bottom: 40px;
          max-width: 600px;
        }

        .specs-title {
          font-size: 3rem;
          margin-bottom: 16px;
        }

        .specs-subtitle {
          color: var(--text-secondary);
          font-size: 1.1rem;
        }

        .specs-grid {
          display: grid;
          grid-template-columns: 2fr 1.5fr 1.5fr;
          gap: 24px;
          height: calc(100vh - 350px);
        }

        .spec-card {
          padding: 32px;
          display: flex;
          flex-direction: column;
        }

        .spec-card-header {
          display: flex;
          align-items: center;
          gap: 16px;
          margin-bottom: 32px;
        }

        .spec-icon {
          color: var(--text-accent);
          padding: 8px;
          background: rgba(0, 210, 255, 0.1);
          border-radius: 8px;
          width: 40px;
          height: 40px;
        }

        .spec-content {
          display: flex;
          flex-direction: column;
          gap: 24px;
          flex: 1;
        }

        .spec-item {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .spec-label {
          font-size: 0.75rem;
          color: var(--text-secondary);
          letter-spacing: 0.1em;
        }

        .spec-value {
          font-size: 1.1rem;
          font-weight: 500;
        }

        .spec-stack {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        .h-half {
          flex: 1;
        }

        .display-visual-img {
          margin-top: auto;
          height: 120px;
          width: 100%;
          object-fit: cover;
          border-radius: 12px;
        }
      `}</style>
    </div>
  );
};

export default TechSpecs;
