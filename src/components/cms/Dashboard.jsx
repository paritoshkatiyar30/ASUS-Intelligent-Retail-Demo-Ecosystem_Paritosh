import React from 'react';
import { motion } from 'framer-motion';
import { Activity, Users, MonitorSmartphone, MapPin } from 'lucide-react';

const Dashboard = () => {
  const stats = [
    { label: 'Active Devices', value: '1,248', change: '+12%', icon: <MonitorSmartphone /> },
    { label: 'Total Interactions', value: '45.2K', change: '+8%', icon: <Activity /> },
    { label: 'Avg. Session', value: '2m 14s', change: '+5s', icon: <Users /> },
    { label: 'Active Regions', value: '14', change: '0', icon: <MapPin /> },
  ];

  return (
    <div className="cms-page">
      <header className="page-header">
        <h1>Global Dashboard</h1>
        <p>Real-time telemetry and retail insights.</p>
      </header>

      <div className="stats-grid">
        {stats.map((stat, i) => (
          <motion.div 
            key={i}
            className="stat-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <div className="stat-icon">{stat.icon}</div>
            <div className="stat-info">
              <span className="stat-label">{stat.label}</span>
              <div className="stat-val-row">
                <span className="stat-value">{stat.value}</span>
                <span className={`stat-change ${stat.change.startsWith('+') ? 'positive' : 'neutral'}`}>
                  {stat.change}
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="dashboard-content">
        <motion.div 
          className="panel geo-panel"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <h3>Geographic Activity</h3>
          {/* Mock Map visualization */}
          <div className="mock-map">
            <div className="pulse-dot" style={{ top: '30%', left: '20%' }}></div>
            <div className="pulse-dot" style={{ top: '45%', left: '70%' }}></div>
            <div className="pulse-dot" style={{ top: '60%', left: '40%' }}></div>
            <div className="pulse-dot" style={{ top: '20%', left: '50%' }}></div>
          </div>
        </motion.div>

        <motion.div 
          className="panel product-panel"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <h3>Top Performing SKUs</h3>
          <ul className="sku-list">
            <li>
              <span>CX3401 (Chromebook Vibe)</span>
              <div className="bar-bg"><div className="bar-fill" style={{ width: '85%' }}></div></div>
            </li>
            <li>
              <span>UX8402 (Zenbook Pro)</span>
              <div className="bar-bg"><div className="bar-fill" style={{ width: '65%' }}></div></div>
            </li>
            <li>
              <span>GA402 (ROG Zephyrus)</span>
              <div className="bar-bg"><div className="bar-fill" style={{ width: '45%' }}></div></div>
            </li>
          </ul>
        </motion.div>
      </div>

      <style>{`
        .cms-page {
          padding: 32px;
        }

        .page-header {
          margin-bottom: 32px;
        }

        .page-header h1 {
          font-size: 2rem;
          margin-bottom: 4px;
        }

        .page-header p {
          color: #666;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 24px;
          margin-bottom: 32px;
        }

        .stat-card {
          background: white;
          padding: 24px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          gap: 16px;
          box-shadow: 0 4px 6px rgba(0,0,0,0.02);
        }

        .stat-icon {
          width: 48px;
          height: 48px;
          background: rgba(0, 83, 155, 0.1);
          color: var(--asus-blue);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .stat-info {
          flex: 1;
        }

        .stat-label {
          font-size: 0.85rem;
          color: #666;
          display: block;
          margin-bottom: 4px;
        }

        .stat-val-row {
          display: flex;
          align-items: baseline;
          gap: 8px;
        }

        .stat-value {
          font-size: 1.5rem;
          font-weight: 700;
          color: #333;
        }

        .stat-change {
          font-size: 0.8rem;
          font-weight: 600;
        }

        .stat-change.positive { color: #4caf50; }
        .stat-change.neutral { color: #9e9e9e; }

        .dashboard-content {
          display: grid;
          grid-template-columns: 2fr 1fr;
          gap: 24px;
        }

        .panel {
          background: white;
          border-radius: 12px;
          padding: 24px;
          box-shadow: 0 4px 6px rgba(0,0,0,0.02);
        }

        .panel h3 {
          margin-bottom: 24px;
          font-size: 1.1rem;
          color: #333;
        }

        .mock-map {
          height: 300px;
          background: #e0e5ec;
          border-radius: 8px;
          position: relative;
          overflow: hidden;
          background-image: radial-gradient(#cbd5e1 1px, transparent 1px);
          background-size: 20px 20px;
        }

        .pulse-dot {
          position: absolute;
          width: 12px;
          height: 12px;
          background: var(--asus-blue);
          border-radius: 50%;
          transform: translate(-50%, -50%);
        }

        .pulse-dot::after {
          content: '';
          position: absolute;
          inset: -10px;
          border-radius: 50%;
          background: var(--asus-blue);
          opacity: 0.4;
          animation: pulse 2s infinite;
        }

        @keyframes pulse {
          0% { transform: scale(0.5); opacity: 0.8; }
          100% { transform: scale(2); opacity: 0; }
        }

        .sku-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .sku-list li span {
          display: block;
          font-size: 0.9rem;
          margin-bottom: 8px;
          color: #444;
          font-weight: 500;
        }

        .bar-bg {
          height: 8px;
          background: #f0f0f0;
          border-radius: 4px;
          overflow: hidden;
        }

        .bar-fill {
          height: 100%;
          background: var(--asus-light-blue);
          border-radius: 4px;
        }
      `}</style>
    </div>
  );
};

export default Dashboard;
