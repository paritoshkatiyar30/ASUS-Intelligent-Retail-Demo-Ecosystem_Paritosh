import React, { useState } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { LayoutDashboard, Upload, MapPin, Calendar, BarChart3, LogOut } from 'lucide-react';

const CMSLayout = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { id: 'dashboard', icon: <LayoutDashboard size={20} />, label: 'Dashboard', path: '/cms/dashboard' },
    { id: 'upload', icon: <Upload size={20} />, label: 'Content Upload', path: '/cms/upload' },
    { id: 'assignment', icon: <MapPin size={20} />, label: 'Assignment', path: '/cms/assignment' },
    { id: 'scheduling', icon: <Calendar size={20} />, label: 'Scheduling', path: '/cms/scheduling' },
    { id: 'reporting', icon: <BarChart3 size={20} />, label: 'Reporting', path: '/cms/reporting' },
  ];

  return (
    <div className="cms-app">
      {/* Sidebar Navigation */}
      <aside className="cms-sidebar glass-panel">
        <div className="cms-brand">
          <span className="brand-logo text-accent-gradient">ASUS CMS</span>
          <span className="role-badge">Super Admin</span>
        </div>

        <nav className="cms-nav">
          {navItems.map(item => (
            <button
              key={item.id}
              className={`nav-item ${location.pathname === item.path ? 'active' : ''}`}
              onClick={() => navigate(item.path)}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="cms-sidebar-footer">
          <button className="nav-item logout" onClick={() => navigate('/cms/login')}>
            <LogOut size={20} />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="cms-main">
        <Outlet />
      </main>

      <style>{`
        .cms-app {
          display: flex;
          height: 100vh;
          background: #f4f5f7;
          color: #1a1a24;
        }

        .cms-sidebar {
          width: 280px;
          background: white;
          border-right: 1px solid rgba(0,0,0,0.05);
          display: flex;
          flex-direction: column;
          padding: 24px 0;
          box-shadow: 2px 0 10px rgba(0,0,0,0.02);
          border-radius: 0;
        }

        .cms-brand {
          padding: 0 24px 32px;
          border-bottom: 1px solid rgba(0,0,0,0.05);
          margin-bottom: 24px;
        }

        .cms-brand .brand-logo {
          font-family: var(--font-display);
          font-size: 1.5rem;
          font-weight: 700;
          display: block;
          margin-bottom: 8px;
        }

        .role-badge {
          background: rgba(0, 83, 155, 0.1);
          color: var(--asus-blue);
          padding: 4px 8px;
          border-radius: 4px;
          font-size: 0.75rem;
          font-weight: 600;
        }

        .cms-nav {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 4px;
          padding: 0 16px;
        }

        .nav-item {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px 16px;
          border-radius: 8px;
          color: #666;
          transition: all var(--transition-fast);
          font-weight: 500;
          width: 100%;
          text-align: left;
        }

        .nav-item:hover {
          background: rgba(0,0,0,0.03);
          color: #333;
        }

        .nav-item.active {
          background: rgba(0, 83, 155, 0.1);
          color: var(--asus-blue);
        }

        .cms-sidebar-footer {
          padding: 24px 16px 0;
          border-top: 1px solid rgba(0,0,0,0.05);
        }

        .logout {
          color: #d32f2f;
        }

        .logout:hover {
          background: rgba(211, 47, 47, 0.05);
          color: #d32f2f;
        }

        .cms-main {
          flex: 1;
          overflow-y: auto;
          background: #f4f5f7;
          position: relative;
        }
      `}</style>
    </div>
  );
};

export default CMSLayout;
