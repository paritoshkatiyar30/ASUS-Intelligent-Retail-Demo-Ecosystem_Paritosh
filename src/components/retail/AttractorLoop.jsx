import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const AttractorLoop = () => {
  const navigate = useNavigate();

  // Any user interaction should exit the attractor loop
  useEffect(() => {
    const handleInteraction = () => {
      navigate('/retail/home');
    };

    window.addEventListener('click', handleInteraction);
    window.addEventListener('touchstart', handleInteraction);
    window.addEventListener('keydown', handleInteraction);
    window.addEventListener('mousemove', handleInteraction);

    return () => {
      window.removeEventListener('click', handleInteraction);
      window.removeEventListener('touchstart', handleInteraction);
      window.removeEventListener('keydown', handleInteraction);
      window.removeEventListener('mousemove', handleInteraction);
    };
  }, [navigate]);

  return (
    <div className="attractor-container">
      {/* Background ambient animation */}
      <motion.div 
        className="ambient-glow"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      
      <div className="center-content">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5 }}
          className="logo-container"
        >
          {/* Using a text logo with sleek typography instead of an image for prototype */}
          <h1 className="asus-logo">ASUS</h1>
          <motion.div 
            className="logo-reflection"
            animate={{ opacity: [0.1, 0.5, 0.1] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            ASUS
          </motion.div>
        </motion.div>
        
        <motion.p 
          className="tagline text-gradient"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
        >
          INNOVATION AWAITS
        </motion.p>
        
        <motion.div 
          className="touch-prompt"
          animate={{ y: [0, 10, 0], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          Touch Anywhere to Explore
        </motion.div>
      </div>

      <style>{`
        .attractor-container {
          position: fixed;
          inset: 0;
          background: #000;
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 100;
          overflow: hidden;
          cursor: pointer;
        }

        .ambient-glow {
          position: absolute;
          width: 60vw;
          height: 60vw;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(0, 168, 232, 0.15) 0%, transparent 70%);
          filter: blur(60px);
          z-index: 0;
        }

        .center-content {
          position: relative;
          z-index: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 40px;
        }

        .logo-container {
          position: relative;
        }

        .asus-logo {
          font-family: var(--font-display);
          font-size: 8rem;
          font-weight: 700;
          letter-spacing: 0.1em;
          color: white;
          margin: 0;
          line-height: 1;
          background: linear-gradient(180deg, #ffffff 0%, #a0a0a5 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .logo-reflection {
          position: absolute;
          top: 100%;
          left: 0;
          right: 0;
          font-family: var(--font-display);
          font-size: 8rem;
          font-weight: 700;
          letter-spacing: 0.1em;
          color: white;
          margin: 0;
          line-height: 1;
          transform: scaleY(-1);
          background: linear-gradient(0deg, rgba(255,255,255,0.4) 0%, transparent 40%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          filter: blur(2px);
        }

        .tagline {
          font-family: var(--font-sans);
          letter-spacing: 0.3em;
          font-size: 0.9rem;
          text-transform: uppercase;
          margin-top: 20px;
        }

        .touch-prompt {
          position: absolute;
          bottom: -150px;
          color: var(--text-secondary);
          font-size: 0.8rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
        }
      `}</style>
    </div>
  );
};

export default AttractorLoop;
