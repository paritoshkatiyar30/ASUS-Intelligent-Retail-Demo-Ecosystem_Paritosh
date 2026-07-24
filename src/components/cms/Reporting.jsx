import React from 'react';
import { Download, TrendingUp, TrendingDown } from 'lucide-react';

const Reporting = () => {
  return (
    <div className="cms-page">
      <header className="page-header">
        <div className="header-left">
          <h1>Analytics & Reporting</h1>
          <p>Exportable data on customer interactions and engagement.</p>
        </div>
        <button className="btn-primary export-btn">
          <Download size={18} />
          Export CSV
        </button>
      </header>

      <div className="reporting-content">
        <div className="panel chart-panel">
          <h3>Engagement Over Time (Last 30 Days)</h3>
          
          <div className="mock-chart-container">
            {/* CSS-based mock line chart */}
            <div className="y-axis">
              <span>5k</span>
              <span>4k</span>
              <span>3k</span>
              <span>2k</span>
              <span>1k</span>
              <span>0</span>
            </div>
            <div className="chart-area">
              <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="chart-svg">
                <defs>
                  <linearGradient id="gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="var(--asus-blue)" stopOpacity="0.5" />
                    <stop offset="100%" stopColor="var(--asus-blue)" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path d="M0,80 L10,75 L20,60 L30,65 L40,40 L50,45 L60,30 L70,35 L80,20 L90,25 L100,10 L100,100 L0,100 Z" fill="url(#gradient)" />
                <polyline points="0,80 10,75 20,60 30,65 40,40 50,45 60,30 70,35 80,20 90,25 100,10" fill="none" stroke="var(--asus-blue)" strokeWidth="2" />
              </svg>
            </div>
          </div>
        </div>

        <div className="metrics-row">
          <div className="panel metric-panel">
            <h4>Most Viewed Module</h4>
            <div className="metric-value">Media Gallery</div>
            <div className="metric-trend positive">
              <TrendingUp size={16} />
              <span>42% of sessions</span>
            </div>
          </div>
          
          <div className="panel metric-panel">
            <h4>Avg Dwell Time</h4>
            <div className="metric-value">4m 12s</div>
            <div className="metric-trend positive">
              <TrendingUp size={16} />
              <span>+18s vs last month</span>
            </div>
          </div>

          <div className="panel metric-panel">
            <h4>Interaction Drop-off</h4>
            <div className="metric-value">Tech Specs</div>
            <div className="metric-trend negative">
              <TrendingDown size={16} />
              <span>-5% engagement</span>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .cms-page { padding: 32px; height: 100%; display: flex; flex-direction: column; }
        
        .page-header { 
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 32px; 
        }
        
        .header-left h1 { font-size: 2rem; margin-bottom: 4px; }
        .header-left p { color: #666; }

        .reporting-content {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        .panel {
          background: white;
          border-radius: 12px;
          padding: 24px;
          box-shadow: 0 4px 6px rgba(0,0,0,0.02);
        }

        .chart-panel h3 {
          margin-bottom: 24px;
          color: #333;
        }

        .mock-chart-container {
          display: flex;
          height: 300px;
          gap: 16px;
        }

        .y-axis {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          color: #999;
          font-size: 0.8rem;
          padding-bottom: 20px;
        }

        .chart-area {
          flex: 1;
          border-left: 1px solid #eee;
          border-bottom: 1px solid #eee;
          position: relative;
        }

        .chart-svg {
          width: 100%;
          height: 100%;
        }

        .metrics-row {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }

        .metric-panel h4 {
          color: #666;
          font-size: 0.9rem;
          font-weight: 500;
          margin-bottom: 12px;
        }

        .metric-value {
          font-size: 1.5rem;
          font-weight: 600;
          color: #333;
          margin-bottom: 8px;
        }

        .metric-trend {
          display: flex;
          align-items: center;
          gap: 4px;
          font-size: 0.85rem;
          font-weight: 500;
        }

        .metric-trend.positive { color: #2e7d32; }
        .metric-trend.negative { color: #c62828; }
      `}</style>
    </div>
  );
};

export default Reporting;
