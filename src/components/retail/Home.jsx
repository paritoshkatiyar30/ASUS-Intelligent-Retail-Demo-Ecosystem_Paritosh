import React from 'react';
import { useOutletContext, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronRight, Cpu, Image, Settings } from 'lucide-react';

const Home = () => {
  const { product } = useOutletContext();
  const navigate = useNavigate();

  const features = [
    { id: 'ksp', icon: <Cpu size={24} />, title: 'FEATURES', subtitle: 'Explore core technologies', path: '/retail/ksp' },
    { id: 'specs', icon: <Settings size={24} />, title: 'SPECIFICATIONS', subtitle: 'Technical deep dive', path: '/retail/specs' },
    { id: 'media', icon: <Image size={24} />, title: 'MEDIA GALLERY', subtitle: '360° views and videos', path: '/retail/media' },
  ];

  return (
    <div className="home-container">
      <div className="product-showcase">
        <motion.div 
          className="product-image-container"
          initial={{ opacity: 0, scale: 0.9, x: -50 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <img 
            src="https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&q=80&w=1200" 
            alt="ASUS Laptop" 
            className="product-main-image"
          />
          <div className="product-glow"></div>
        </motion.div>
      </div>

      <div className="product-details">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h1 className="product-title">{product.name}</h1>
          <h2 className="product-tagline text-accent-gradient">{product.tagline}</h2>
          <p className="product-description">{product.description}</p>
        </motion.div>

        <motion.div 
          className="navigation-cards"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          {features.map((feature, index) => (
            <motion.button
              key={feature.id}
              className="nav-card glass-panel"
              onClick={() => navigate(feature.path)}
              whileHover={{ scale: 1.02, x: 10, backgroundColor: 'rgba(255,255,255,0.1)' }}
              whileTap={{ scale: 0.98 }}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + (index * 0.1) }}
            >
              <div className="icon-wrapper">
                {feature.icon}
              </div>
              <div className="card-text">
                <h3>{feature.title}</h3>
                <span>{feature.subtitle}</span>
              </div>
              <ChevronRight className="arrow-icon" color="var(--text-secondary)" />
            </motion.button>
          ))}
        </motion.div>
      </div>

      <style>{`
        .home-container {
          display: flex;
          height: 100%;
          align-items: center;
          padding: 80px 48px;
          gap: 60px;
        }

        .product-showcase {
          flex: 1;
          display: flex;
          justify-content: center;
          align-items: center;
          position: relative;
        }

        .product-image-container {
          position: relative;
          width: 100%;
          max-width: 600px;
          height: 400px;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .product-main-image {
          width: 100%;
          max-width: 600px;
          border-radius: 12px;
          box-shadow: 0 20px 40px rgba(0,0,0,0.5);
          position: relative;
          z-index: 2;
          transform: perspective(1000px) rotateY(5deg) rotateX(2deg);
        }

        .product-glow {
          position: absolute;
          width: 300px;
          height: 300px;
          background: var(--asus-blue);
          filter: blur(100px);
          opacity: 0.3;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          z-index: 1;
        }

        .product-details {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 40px;
          max-width: 500px;
        }

        .product-title {
          font-size: 3.5rem;
          line-height: 1.1;
          margin-bottom: 16px;
        }

        .product-tagline {
          font-size: 1.2rem;
          font-weight: 400;
          margin-bottom: 24px;
        }

        .product-description {
          color: var(--text-secondary);
          font-size: 1rem;
          line-height: 1.6;
        }

        .navigation-cards {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .nav-card {
          display: flex;
          align-items: center;
          padding: 20px 24px;
          text-align: left;
          width: 100%;
          gap: 20px;
        }

        .icon-wrapper {
          width: 48px;
          height: 48px;
          background: rgba(255,255,255,0.05);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--text-accent);
        }

        .card-text {
          flex: 1;
        }

        .card-text h3 {
          font-size: 1.1rem;
          margin-bottom: 4px;
        }

        .card-text span {
          font-size: 0.85rem;
          color: var(--text-secondary);
        }

        .arrow-icon {
          transition: transform var(--transition-fast);
        }

        .nav-card:hover .arrow-icon {
          transform: translateX(5px);
          color: var(--text-primary);
        }
      `}</style>
    </div>
  );
};

export default Home;
