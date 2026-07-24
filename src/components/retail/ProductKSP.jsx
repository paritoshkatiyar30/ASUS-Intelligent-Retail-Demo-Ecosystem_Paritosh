import React, { useState } from 'react';
import { useOutletContext, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

const ProductKSP = () => {
  const { product } = useOutletContext();
  const navigate = useNavigate();
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextKsp = () => setCurrentIndex((prev) => (prev + 1) % product.ksp.length);
  const prevKsp = () => setCurrentIndex((prev) => (prev - 1 + product.ksp.length) % product.ksp.length);

  return (
    <div className="ksp-container">
      <button className="back-btn glass-panel" onClick={() => navigate('/retail/home')}>
        <X size={24} />
      </button>

      <div className="ksp-carousel">
        <button className="nav-btn prev-btn glass-panel" onClick={prevKsp}>
          <ChevronLeft size={32} />
        </button>

        <div className="ksp-content">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.1 }}
              transition={{ duration: 0.5 }}
              className="ksp-card glass-panel"
            >
              <div className="ksp-visual">
                {currentIndex === 0 && <img src="https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800" alt="AI Productivity" className="ksp-image" />}
                {currentIndex === 1 && <img src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800" alt="Military Grade" className="ksp-image" />}
                {currentIndex === 2 && <img src="https://images.unsplash.com/photo-1585338107529-13afc5f02586?auto=format&fit=crop&q=80&w=800" alt="Fast Charging" className="ksp-image" />}
              </div>
              
              <div className="ksp-text">
                <span className="ksp-subtitle">{product.ksp[currentIndex].subtitle}</span>
                <h2 className="ksp-title">{product.ksp[currentIndex].title}</h2>
                <p className="ksp-desc">{product.ksp[currentIndex].description}</p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <button className="nav-btn next-btn glass-panel" onClick={nextKsp}>
          <ChevronRight size={32} />
        </button>
      </div>

      <div className="ksp-indicators">
        {product.ksp.map((_, idx) => (
          <div 
            key={idx} 
            className={`indicator ${idx === currentIndex ? 'active' : ''}`}
            onClick={() => setCurrentIndex(idx)}
          />
        ))}
      </div>

      <style>{`
        .ksp-container {
          height: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 80px 48px;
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

        .ksp-carousel {
          display: flex;
          align-items: center;
          gap: 60px;
          width: 100%;
          max-width: 1200px;
        }

        .nav-btn {
          width: 64px;
          height: 64px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--text-accent);
          transition: all var(--transition-fast);
        }

        .nav-btn:hover {
          background: var(--surface-active);
          transform: scale(1.1);
        }

        .ksp-content {
          flex: 1;
          height: 500px;
          position: relative;
        }

        .ksp-card {
          width: 100%;
          height: 100%;
          display: flex;
          border-radius: var(--radius-lg);
          overflow: hidden;
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.05);
        }

        .ksp-visual {
          flex: 1;
          background: #111;
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }

        .ksp-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          border-radius: inherit;
        }

        .ksp-text {
          flex: 1;
          padding: 60px;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        .ksp-subtitle {
          color: var(--text-accent);
          font-size: 0.9rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          margin-bottom: 16px;
        }

        .ksp-title {
          font-size: 2.5rem;
          margin-bottom: 24px;
          line-height: 1.2;
        }

        .ksp-desc {
          color: var(--text-secondary);
          font-size: 1.1rem;
          line-height: 1.6;
        }

        .ksp-indicators {
          display: flex;
          gap: 12px;
          margin-top: 40px;
        }

        .indicator {
          width: 40px;
          height: 4px;
          background: var(--surface-primary);
          border-radius: 2px;
          cursor: pointer;
          transition: all var(--transition-fast);
        }

        .indicator.active {
          background: var(--text-accent);
          width: 60px;
        }
      `}</style>
    </div>
  );
};

export default ProductKSP;
