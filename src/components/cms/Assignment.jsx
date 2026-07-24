import React, { useState } from 'react';
import { Search, Filter, CheckCircle2 } from 'lucide-react';

const Assignment = () => {
  const [selectedStores, setSelectedStores] = useState([]);

  const stores = [
    { id: 1, name: 'Best Buy - NY', region: 'North America', status: 'Online' },
    { id: 2, name: 'Currys - London', region: 'Europe', status: 'Online' },
    { id: 3, name: 'Bic Camera - Tokyo', region: 'Asia', status: 'Offline' },
    { id: 4, name: 'JB Hi-Fi - Sydney', region: 'Oceania', status: 'Online' },
  ];

  const toggleStore = (id) => {
    setSelectedStores(prev => 
      prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id]
    );
  };

  return (
    <div className="cms-page">
      <header className="page-header">
        <h1>Device Assignment</h1>
        <p>Target distribution by Store, Region, or Device Status.</p>
      </header>

      <div className="assignment-layout">
        <div className="filters-panel panel">
          <h3>Targeting Filters</h3>
          
          <div className="filter-group">
            <label>Region</label>
            <select>
              <option>All Regions</option>
              <option>North America</option>
              <option>Europe</option>
              <option>Asia</option>
            </select>
          </div>

          <div className="filter-group">
            <label>Device Status</label>
            <select>
              <option>All Statuses</option>
              <option>Online</option>
              <option>Offline</option>
            </select>
          </div>
          
          <button className="btn-primary w-full" style={{ marginTop: 'auto' }}>
            Apply Assignment ({selectedStores.length})
          </button>
        </div>

        <div className="stores-panel panel">
          <div className="search-bar">
            <Search size={18} className="search-icon" />
            <input type="text" placeholder="Search stores..." />
          </div>

          <table className="data-table">
            <thead>
              <tr>
                <th width="40">
                  <input type="checkbox" />
                </th>
                <th>Store Name</th>
                <th>Region</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {stores.map(store => (
                <tr key={store.id} onClick={() => toggleStore(store.id)} className={selectedStores.includes(store.id) ? 'selected' : ''}>
                  <td>
                    <input 
                      type="checkbox" 
                      checked={selectedStores.includes(store.id)}
                      readOnly
                    />
                  </td>
                  <td className="fw-500">{store.name}</td>
                  <td>{store.region}</td>
                  <td>
                    <span className={`status-badge ${store.status.toLowerCase()}`}>
                      {store.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <style>{`
        .cms-page { padding: 32px; height: 100%; display: flex; flex-direction: column; }
        .page-header { margin-bottom: 32px; }
        .page-header h1 { font-size: 2rem; margin-bottom: 4px; }
        .page-header p { color: #666; }

        .assignment-layout {
          display: grid;
          grid-template-columns: 300px 1fr;
          gap: 24px;
          flex: 1;
        }

        .panel {
          background: white;
          border-radius: 12px;
          padding: 24px;
          box-shadow: 0 4px 6px rgba(0,0,0,0.02);
          display: flex;
          flex-direction: column;
        }

        .filters-panel h3 {
          margin-bottom: 24px;
          font-size: 1.1rem;
        }

        .filter-group {
          margin-bottom: 20px;
        }

        .filter-group label {
          display: block;
          font-size: 0.9rem;
          font-weight: 500;
          margin-bottom: 8px;
          color: #444;
        }

        .filter-group select {
          width: 100%;
          padding: 10px;
          border: 1px solid #ddd;
          border-radius: 6px;
          outline: none;
        }

        .search-bar {
          position: relative;
          margin-bottom: 24px;
        }

        .search-icon {
          position: absolute;
          left: 12px;
          top: 50%;
          transform: translateY(-50%);
          color: #999;
        }

        .search-bar input {
          width: 100%;
          padding: 12px 12px 12px 40px;
          border: 1px solid #ddd;
          border-radius: 8px;
          font-size: 0.95rem;
          outline: none;
        }

        .data-table {
          width: 100%;
          border-collapse: collapse;
        }

        .data-table th {
          text-align: left;
          padding: 12px 16px;
          border-bottom: 2px solid #eee;
          color: #666;
          font-weight: 500;
          font-size: 0.9rem;
        }

        .data-table td {
          padding: 16px;
          border-bottom: 1px solid #eee;
          cursor: pointer;
        }

        .data-table tr:hover td {
          background: #f9f9f9;
        }

        .data-table tr.selected td {
          background: rgba(0, 83, 155, 0.05);
        }

        .fw-500 { font-weight: 500; }

        .status-badge {
          padding: 4px 10px;
          border-radius: 20px;
          font-size: 0.8rem;
          font-weight: 600;
        }

        .status-badge.online {
          background: #e8f5e9;
          color: #2e7d32;
        }

        .status-badge.offline {
          background: #ffebee;
          color: #c62828;
        }
      `}</style>
    </div>
  );
};

export default Assignment;
