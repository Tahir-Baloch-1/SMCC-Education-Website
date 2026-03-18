import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAdmin } from '../../context/AdminContext';

const AdminLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAdmin();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setError('');
      setLoading(true);
      await login(email, password);
      navigate('/admin');
    } catch (err) {
      setError('Invalid admin credentials. Use admin@smcc.edu / admin123');
    }
    setLoading(false);
  };

  return (
    <div className="auth-page admin-login-page">
      <div className="auth-container">
        <div className="auth-left admin-auth-left">
          <div className="auth-left-content">
            <div className="admin-badge">
              <span className="material-symbols-outlined">admin_panel_settings</span>
              <span>Admin Portal</span>
            </div>
            <h1>System Administration</h1>
            <p>Manage teachers, students, fees, and monitor all institute activities from one place.</p>
            
            <div className="auth-features">
              <div className="auth-feature">
                <span className="material-symbols-outlined">school</span>
                <div>
                  <h3>Teacher Management</h3>
                  <p>Generate join codes, activate/deactivate teachers</p>
                </div>
              </div>
              <div className="auth-feature">
                <span className="material-symbols-outlined">groups</span>
                <div>
                  <h3>Student Oversight</h3>
                  <p>Track all students, their attendance and fees</p>
                </div>
              </div>
              <div className="auth-feature">
                <span className="material-symbols-outlined">payments</span>
                <div>
                  <h3>Fee Management</h3>
                  <p>Monitor payments and generate financial reports</p>
                </div>
              </div>
            </div>

            <div className="demo-credentials">
              <p>Demo Credentials:</p>
              <code>admin@smcc.edu / admin123</code>
            </div>
          </div>
        </div>

        <div className="auth-right">
          <div className="auth-form-container">
            <h2>Admin Login</h2>
            <p className="auth-subtitle">Secure access for administrators only</p>

            {error && <div className="auth-error">{error}</div>}

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Email Address</label>
                <div className="input-with-icon">
                  <span className="material-symbols-outlined">alternate_email</span>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admin@smcc.edu"
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Password</label>
                <div className="input-with-icon">
                  <span className="material-symbols-outlined">lock</span>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    required
                  />
                </div>
              </div>

              <button type="submit" disabled={loading} className="auth-button admin-login-btn">
                {loading ? 'Authenticating...' : 'Access Admin Panel'}
                <span className="material-symbols-outlined">arrow_forward</span>
              </button>
            </form>

            <div className="auth-divider">
              <span>Restricted Access</span>
            </div>

            <div className="auth-alternate">
              <p><Link to="/">Return to Homepage</Link></p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;