import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!email || !password) {
      setError('Please enter both email and password');
      return;
    }

    try {
      setError('');
      setLoading(true);
      const user = await login(email, password);
      
      toast.success(`Welcome back, ${user.name}!`, {
        duration: 3000
      });
      
      navigate('/portal');
    } catch (err) {
      setError('Invalid email or password. Please try again.');
      toast.error('Login failed. Check your credentials.');
    }
    setLoading(false);
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-left">
          <div className="auth-left-content">
            <h1>Empowering Your Academic Journey</h1>
            <p>Log in to your personalized dashboard and take control of your learning experience at SMCC.</p>
            
            <div className="auth-features">
              <div className="auth-feature">
                <span className="material-symbols-outlined">auto_stories</span>
                <div>
                  <h3>Full Course Access</h3>
                  <p>Stream high-quality lectures and access interactive study materials anywhere.</p>
                </div>
              </div>
              <div className="auth-feature">
                <span className="material-symbols-outlined">assignment_turned_in</span>
                <div>
                  <h3>Smart Assignments</h3>
                  <p>Track deadlines, submit tasks, and receive instant feedback from faculty.</p>
                </div>
              </div>
              <div className="auth-feature">
                <span className="material-symbols-outlined">workspace_premium</span>
                <div>
                  <h3>Verified Certificates</h3>
                  <p>Download and share your achievements with blockchain-secured digital certificates.</p>
                </div>
              </div>
            </div>

            <div className="demo-credentials">
              <p>Demo Account:</p>
              <code>student@smcc.edu / password123</code>
            </div>
          </div>
        </div>

        <div className="auth-right">
          <div className="auth-form-container">
            <h2>Welcome Back</h2>
            <p className="auth-subtitle">Please enter your credentials to access your account.</p>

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
                    placeholder="student@smcc.edu"
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <div className="password-header">
                  <label>Password</label>
                  <Link to="/forgot-password">Forgot password?</Link>
                </div>
                <div className="input-with-icon">
                  <span className="material-symbols-outlined">lock_open</span>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    required
                  />
                </div>
              </div>

              <div className="form-checkbox">
                <input type="checkbox" id="remember" />
                <label htmlFor="remember">Keep me logged in on this device</label>
              </div>

              <button type="submit" disabled={loading} className="auth-button">
                {loading ? 'Signing in...' : 'Sign In to Portal'}
                <span className="material-symbols-outlined">arrow_forward</span>
              </button>
            </form>

            <div className="auth-divider">
              <span>Student Identity Auth</span>
            </div>

            <div className="auth-alternate">
              <p>Don't have an account? <Link to="/signup">Sign Up</Link></p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;