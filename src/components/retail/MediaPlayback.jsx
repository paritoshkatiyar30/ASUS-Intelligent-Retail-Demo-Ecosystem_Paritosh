import React, { useState } from 'react';
import { useOutletContext, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Play, Maximize2 } from 'lucide-react';

const MediaPlayback = () => {
  const { product } = useOutletContext();
  const navigate = useNavigate();
  const [activeMedia, setActiveMedia] = useState(product.media[0]);
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div className="media-container">
      <button className="back-btn glass-panel" onClick={() => navigate('/retail/home')}>
        <X size={24} />
      </button>

      <motion.div 
        className="media-header"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="media-title">Media Gallery</h1>
        <p className="media-subtitle">Experience the {product.name} in stunning detail through our curated showcase.</p>
      </motion.div>

      <div className="media-content">
        {/* Main Player */}
        <motion.div 
          className="main-player glass-panel"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
        >
          <div className="video-placeholder">
            {/* Stock video poster */}
            <img src={activeMedia.poster} alt={activeMedia.title} className="video-poster-bg" />
            
            <button 
              className="play-btn"
              onClick={() => setIsPlaying(!isPlaying)}
            >
              {isPlaying ? (
                <div className="playing-indicator">
                  <span className="bar"></span>
                  <span className="bar"></span>
                  <span className="bar"></span>
                </div>
              ) : (
                <Play size={48} fill="currentColor" />
              )}
            </button>
            
            <div className="player-controls">
              <div className="progress-bar">
                <div className="progress" style={{ width: isPlaying ? '45%' : '0%' }}></div>
              </div>
              <Maximize2 size={20} className="fullscreen-icon" />
            </div>
          </div>
          
          <div className="player-info">
            <span className="featured-badge">FEATURED CONTENT</span>
            <h2>{activeMedia.title}</h2>
            <div className="media-meta">
              <div className="meta-item">
                <span>DURATION</span>
                <strong>{activeMedia.duration}</strong>
              </div>
              <div className="meta-item">
                <span>RESOLUTION</span>
                <strong>4K HDR</strong>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Thumbnail Grid */}
        <motion.div 
          className="thumbnail-list"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          {product.media.map((media, idx) => (
            <div 
              key={idx}
              className={`thumbnail glass-panel ${activeMedia.title === media.title ? 'active' : ''}`}
              onClick={() => {
                setActiveMedia(media);
                setIsPlaying(false);
              }}
            >
              <div className="thumb-img" style={{ backgroundImage: `url(${media.poster})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
                <div className="thumb-overlay"></div>
                <Play size={24} className="thumb-play" />
                <span className="thumb-duration">{media.duration}</span>
              </div>
              <h3 className="thumb-title">{media.title}</h3>
            </div>
          ))}
        </motion.div>
      </div>

      <style>{`
        .media-container {
          padding: 80px 48px;
          height: 100%;
          display: flex;
          flex-direction: column;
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

        .media-header {
          margin-bottom: 32px;
        }

        .media-title {
          font-size: 3rem;
          margin-bottom: 8px;
        }

        .media-subtitle {
          color: var(--text-secondary);
        }

        .media-content {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        .main-player {
          flex: 1;
          display: flex;
          flex-direction: column;
          overflow: hidden;
          padding: 0;
          position: relative;
        }

        .video-placeholder {
          flex: 1;
          position: relative;
          background: #000;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }

        .video-poster-bg {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          opacity: 0.6;
        }

        .play-btn {
          position: relative;
          z-index: 2;
          width: 96px;
          height: 96px;
          border-radius: 50%;
          background: rgba(0, 210, 255, 0.2);
          backdrop-filter: blur(8px);
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          border: 1px solid rgba(0, 210, 255, 0.4);
          transition: all var(--transition-fast);
        }

        .play-btn:hover {
          transform: scale(1.1);
          background: rgba(0, 210, 255, 0.4);
        }

        .playing-indicator {
          display: flex;
          gap: 4px;
          align-items: flex-end;
          height: 30px;
        }

        .bar {
          width: 6px;
          background: white;
          border-radius: 3px;
          animation: bounce 1s infinite alternate;
        }

        .bar:nth-child(1) { height: 100%; animation-delay: 0s; }
        .bar:nth-child(2) { height: 60%; animation-delay: 0.2s; }
        .bar:nth-child(3) { height: 80%; animation-delay: 0.4s; }

        @keyframes bounce {
          0% { transform: scaleY(0.5); }
          100% { transform: scaleY(1); }
        }

        .player-controls {
          position: absolute;
          bottom: 24px;
          left: 32px;
          right: 32px;
          display: flex;
          align-items: center;
          gap: 16px;
          z-index: 2;
        }

        .progress-bar {
          flex: 1;
          height: 4px;
          background: rgba(255,255,255,0.2);
          border-radius: 2px;
          overflow: hidden;
        }

        .progress {
          height: 100%;
          background: var(--text-accent);
          transition: width 0.3s;
        }

        .fullscreen-icon {
          color: white;
          cursor: pointer;
        }

        .player-info {
          padding: 24px 32px;
          background: rgba(0,0,0,0.4);
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          z-index: 3;
          pointer-events: none;
        }

        .player-info h2 {
          font-size: 2rem;
          margin-top: 8px;
        }

        .featured-badge {
          background: rgba(0, 210, 255, 0.2);
          color: var(--text-accent);
          padding: 4px 8px;
          border-radius: 4px;
          font-size: 0.7rem;
          letter-spacing: 0.1em;
          font-weight: 600;
        }

        .media-meta {
          display: flex;
          gap: 32px;
        }

        .meta-item {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
        }

        .meta-item span {
          font-size: 0.7rem;
          color: var(--text-secondary);
          letter-spacing: 0.1em;
        }

        .meta-item strong {
          font-size: 1.2rem;
        }

        .thumbnail-list {
          display: flex;
          gap: 24px;
          height: 160px;
        }

        .thumbnail {
          flex: 1;
          padding: 16px;
          display: flex;
          flex-direction: column;
          gap: 12px;
          cursor: pointer;
          transition: all var(--transition-fast);
        }

        .thumbnail:hover, .thumbnail.active {
          border-color: var(--text-accent);
          background: rgba(0, 210, 255, 0.05);
        }

        .thumb-img {
          flex: 1;
          background: #222;
          border-radius: 8px;
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }

        .thumb-overlay {
          position: absolute;
          inset: 0;
          background: rgba(0,0,0,0.5);
          transition: background 0.2s;
        }

        .thumbnail:hover .thumb-overlay, .thumbnail.active .thumb-overlay {
          background: rgba(0,0,0,0.2);
        }

        .thumb-play {
          color: white;
          opacity: 0.5;
        }

        .thumbnail:hover .thumb-play, .thumbnail.active .thumb-play {
          opacity: 1;
          color: var(--text-accent);
        }

        .thumb-duration {
          position: absolute;
          bottom: 8px;
          right: 8px;
          background: rgba(0,0,0,0.6);
          padding: 2px 6px;
          border-radius: 4px;
          font-size: 0.7rem;
        }

        .thumb-title {
          font-size: 0.9rem;
          font-weight: 500;
        }
      `}</style>
    </div>
  );
};

export default MediaPlayback;
