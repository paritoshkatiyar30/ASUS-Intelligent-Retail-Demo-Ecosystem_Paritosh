import React, { useState } from 'react';
import { useCMS } from '../../context/CMSContext';
import { Calendar as CalendarIcon, Clock } from 'lucide-react';

const Scheduling = () => {
  const { content, addCampaign } = useCMS();
  const [formData, setFormData] = useState({
    name: '',
    startDate: '',
    endDate: '',
    sku: content.products[0].id
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    addCampaign(formData);
    setFormData({ ...formData, name: '', startDate: '', endDate: '' });
    alert('Campaign scheduled successfully!');
  };

  return (
    <div className="cms-page">
      <header className="page-header">
        <h1>Campaign Scheduling</h1>
        <p>Set duration and auto-expiration rules for demo content.</p>
      </header>

      <div className="scheduling-content">
        <div className="panel schedule-form-panel">
          <h3>Create New Schedule</h3>
          
          <form onSubmit={handleSubmit} className="schedule-form">
            <div className="form-group">
              <label>Campaign Name</label>
              <input 
                type="text" 
                required 
                value={formData.name}
                onChange={e => setFormData({...formData, name: e.target.value})}
                placeholder="e.g., Summer Back to School" 
              />
            </div>

            <div className="form-group">
              <label>Target SKU</label>
              <select 
                value={formData.sku}
                onChange={e => setFormData({...formData, sku: e.target.value})}
              >
                {content.products.map(p => (
                  <option key={p.id} value={p.id}>{p.name}</option>
                ))}
              </select>
            </div>

            <div className="date-row">
              <div className="form-group">
                <label>Start Date</label>
                <div className="input-with-icon">
                  <CalendarIcon size={18} className="icon" />
                  <input 
                    type="date" 
                    required
                    value={formData.startDate}
                    onChange={e => setFormData({...formData, startDate: e.target.value})}
                  />
                </div>
              </div>

              <div className="form-group">
                <label>End Date (Auto-expire)</label>
                <div className="input-with-icon">
                  <Clock size={18} className="icon" />
                  <input 
                    type="date" 
                    required
                    value={formData.endDate}
                    onChange={e => setFormData({...formData, endDate: e.target.value})}
                  />
                </div>
              </div>
            </div>

            <button type="submit" className="btn-primary" style={{ marginTop: '16px' }}>
              Schedule Campaign
            </button>
          </form>
        </div>

        <div className="panel active-schedules">
          <h3>Active Schedules</h3>
          {content.campaigns.length === 0 ? (
            <p className="empty-state">No active campaigns scheduled.</p>
          ) : (
            <div className="campaign-list">
              {content.campaigns.map((camp, idx) => (
                <div key={idx} className="campaign-card">
                  <div className="camp-header">
                    <h4>{camp.name}</h4>
                    <span className="status-badge active">Active</span>
                  </div>
                  <div className="camp-details">
                    <span>SKU: {camp.sku.toUpperCase()}</span>
                    <span>{camp.startDate} to {camp.endDate}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <style>{`
        .cms-page { padding: 32px; height: 100%; display: flex; flex-direction: column; }
        .page-header { margin-bottom: 32px; }
        .page-header h1 { font-size: 2rem; margin-bottom: 4px; }
        .page-header p { color: #666; }

        .scheduling-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 24px;
        }

        .panel {
          background: white;
          border-radius: 12px;
          padding: 32px;
          box-shadow: 0 4px 6px rgba(0,0,0,0.02);
        }

        .panel h3 {
          margin-bottom: 24px;
          font-size: 1.2rem;
          color: #333;
        }

        .schedule-form {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .form-group label {
          display: block;
          font-weight: 500;
          margin-bottom: 8px;
          color: #444;
          font-size: 0.9rem;
        }

        .form-group input, .form-group select {
          width: 100%;
          padding: 12px 16px;
          border: 1px solid #ddd;
          border-radius: 8px;
          font-size: 1rem;
          outline: none;
        }

        .date-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
        }

        .input-with-icon {
          position: relative;
        }

        .input-with-icon .icon {
          position: absolute;
          left: 12px;
          top: 50%;
          transform: translateY(-50%);
          color: #999;
        }

        .input-with-icon input {
          padding-left: 40px;
        }

        .empty-state {
          color: #888;
          text-align: center;
          padding: 40px 0;
          background: #f9f9f9;
          border-radius: 8px;
          border: 1px dashed #ddd;
        }

        .campaign-list {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .campaign-card {
          border: 1px solid #eee;
          border-radius: 8px;
          padding: 16px;
          background: #fafafa;
        }

        .camp-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 8px;
        }

        .camp-header h4 {
          font-size: 1.1rem;
          margin: 0;
        }

        .status-badge {
          padding: 4px 8px;
          border-radius: 4px;
          font-size: 0.75rem;
          font-weight: 600;
        }

        .status-badge.active {
          background: #e8f5e9;
          color: #2e7d32;
        }

        .camp-details {
          display: flex;
          justify-content: space-between;
          color: #666;
          font-size: 0.85rem;
        }
      `}</style>
    </div>
  );
};

export default Scheduling;
