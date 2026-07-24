import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Lock, User } from 'lucide-react';

const Login = () => {
  const navigate = useNavigate();
  const [role, setRole] = useState('super'); // 'super' or 'regional'
  const [loading, setLoading] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      navigate('/cms/dashboard');
    }, 1000);
  };

  return (
    <div className="login-container">
      <motion.div 
        className="login-card"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="login-header">
          <h1 className="text-accent-gradient">ASUS CMS</h1>
          <p>Centralized Content Management</p>
        </div>

        <div className="role-selector">
          <button 
            className={`role-btn ${role === 'super' ? 'active' : ''}`}
            onClick={() => setRole('super')}
            type="button"
          >
            Super Admin
          </button>
          <button 
            className={`role-btn ${role === 'regional' ? 'active' : ''}`}
            onClick={() => setRole('regional')}
            type="button"
          >
            Regional Admin
          </button>
        </div>

        <form onSubmit={handleLogin} className="login-form">
          <div className="input-group">
            <User className="input-icon" size={18} />
            <input type="text" placeholder="Username" required defaultValue={role === 'super' ? 'admin' : 'region_mgr'} />
          </div>
          
          <div className="input-group">
            <Lock className="input-icon" size={18} />
            <input type="password" placeholder="Password" required defaultValue="password123" />
          </div>

          <button type="submit" className="login-submit btn-primary" disabled={loading}>
            {loading ? 'Authenticating...' : 'Sign In'}
          </button>
        </form>
      </motion.div>

      <style>{`
        .login-container {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #f4f5f7;
          color: #1a1a24;
        }

        .login-card {
          background: white;
          padding: 48px;
          border-radius: 16px;
          box-shadow: 0 20px 40px rgba(0,0,0,0.08);
          width: 100%;
          max-width: 440px;
        }

        .login-header {
          text-align: center;
          margin-bottom: 32px;
        }

        .login-header h1 {
          font-size: 2.5rem;
          margin-bottom: 8px;
        }

        .login-header p {
          color: #666;
        }

        .role-selector {
          display: flex;
          background: #f4f5f7;
          border-radius: 8px;
          padding: 4px;
          margin-bottom: 32px;
        }

        .role-btn {
          flex: 1;
          padding: 10px;
          border-radius: 6px;
          font-weight: 500;
          color: #666;
          transition: all 0.2s;
        }

        .role-btn.active {
          background: white;
          color: var(--asus-blue);
          box-shadow: 0 2px 4px rgba(0,0,0,0.05);
        }

        .login-form {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .input-group {
          position: relative;
          display: flex;
          align-items: center;
        }

        .input-icon {
          position: absolute;
          left: 16px;
          color: #999;
        }

        .input-group input {
          width: 100%;
          padding: 14px 16px 14px 44px;
          border: 1px solid #ddd;
          border-radius: 8px;
          font-size: 1rem;
          outline: none;
          transition: border-color 0.2s;
        }

        .input-group input:focus {
          border-color: var(--asus-blue);
        }

        .login-submit {
          margin-top: 16px;
          width: 100%;
          padding: 14px;
        }
      `}</style>
    </div>
  );
};

export default Login;
