import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useTeacher } from '../../context/TeacherContext';

const TeacherLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useTeacher();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setError('');
      setLoading(true);
      await login(email, password);
      navigate('/teacher-portal');
    } catch (err) {
      setError('Invalid email or password. Use teacher@smcc.edu / password');
    }
    setLoading(false);
  };

  return (
    <div className="auth-page teacher-login-page">
      <div className="auth-container">
        <div className="auth-left teacher-auth-left">
          <div className="auth-left-content">
            <div className="teacher-badge">
              <span className="material-symbols-outlined">school</span>
              <span>Faculty Portal</span>
            </div>
            <h1>Teacher's Dashboard</h1>
            <p>Access your teaching dashboard to manage students, track attendance, and monitor progress.</p>
            
            <div className="auth-features">
              <div className="auth-feature">
                <span className="material-symbols-outlined">groups</span>
                <div>
                  <h3>Student Management</h3>
                  <p>View and manage all enrolled students</p>
                </div>
              </div>
              <div className="auth-feature">
                <span className="material-symbols-outlined">event_available</span>
                <div>
                  <h3>Attendance Tracking</h3>
                  <p>Mark daily attendance and view reports</p>
                </div>
              </div>
              <div className="auth-feature">
                <span className="material-symbols-outlined">assessment</span>
                <div>
                  <h3>Performance Analytics</h3>
                  <p>Track student progress and generate reports</p>
                </div>
              </div>
            </div>

            <div className="demo-credentials">
              <p>Demo Credentials:</p>
              <code>teacher@smcc.edu / password</code>
            </div>
          </div>
        </div>

        <div className="auth-right">
          <div className="auth-form-container">
            <h2>Faculty Login</h2>
            <p className="auth-subtitle">Access your teaching dashboard</p>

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
                    placeholder="teacher@smcc.edu"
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

              <button type="submit" disabled={loading} className="auth-button teacher-login-btn">
                {loading ? 'Logging in...' : 'Access Dashboard'}
                <span className="material-symbols-outlined">arrow_forward</span>
              </button>
            </form>

            <div className="auth-divider">
              <span>Faculty Access Only</span>
            </div>

            <div className="auth-alternate">
              <p>Not a teacher? <Link to="/login">Student Login</Link></p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeacherLogin;