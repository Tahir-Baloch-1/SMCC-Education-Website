import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';

const Signup = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
    course: '',
    batch: '',
    agreeTerms: false
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { signup } = useAuth();

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validation
    if (!formData.name || !formData.email || !formData.password) {
      setError('Please fill in all required fields');
      return;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (!formData.agreeTerms) {
      setError('Please agree to the terms and conditions');
      return;
    }

    try {
      setError('');
      setLoading(true);
      await signup(formData);
      
      toast.success('Account created successfully! Please login.', {
        duration: 4000
      });
      
      // Redirect to login page after successful signup
      setTimeout(() => {
        navigate('/login');
      }, 2000);
      
    } catch (err) {
      setError(err.message || 'Failed to create account');
      toast.error(err.message || 'Failed to create account');
    }
    setLoading(false);
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-left">
          <div className="auth-left-content">
            <h1>Join SMCC Today</h1>
            <p>Start your journey towards a successful tech career with industry-leading courses.</p>
            
            <div className="auth-features">
              <div className="auth-feature">
                <span className="material-symbols-outlined">school</span>
                <div>
                  <h3>Expert Instructors</h3>
                  <p>Learn from industry veterans with years of experience.</p>
                </div>
              </div>
              <div className="auth-feature">
                <span className="material-symbols-outlined">groups</span>
                <div>
                  <h3>Community Support</h3>
                  <p>Join a vibrant network of learners and alumni.</p>
                </div>
              </div>
              <div className="auth-feature">
                <span className="material-symbols-outlined">trending_up</span>
                <div>
                  <h3>Career Growth</h3>
                  <p>Get placement assistance and career guidance.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="auth-right">
          <div className="auth-form-container">
            <h2>Create Account</h2>
            <p className="auth-subtitle">Fill in your details to get started.</p>

            {error && <div className="auth-error">{error}</div>}

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Full Name *</label>
                <div className="input-with-icon">
                  <span className="material-symbols-outlined">person</span>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Email Address *</label>
                <div className="input-with-icon">
                  <span className="material-symbols-outlined">alternate_email</span>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="student@smcc.edu"
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Phone Number</label>
                <div className="input-with-icon">
                  <span className="material-symbols-outlined">call</span>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 98765 43210"
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Course Interested</label>
                  <select name="course" value={formData.course} onChange={handleChange}>
                    <option value="">Select Course</option>
                    <option value="Web Development">Web Development</option>
                    <option value="Artificial Intelligence">Artificial Intelligence</option>
                    <option value="Freelancing Mastery">Freelancing Mastery</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Batch Preference</label>
                  <select name="batch" value={formData.batch} onChange={handleChange}>
                    <option value="">Select Batch</option>
                    <option value="Morning (9AM-11AM)">Morning (9AM-11AM)</option>
                    <option value="Evening (6PM-8PM)">Evening (6PM-8PM)</option>
                    <option value="Weekend (Sat-Sun)">Weekend (Sat-Sun)</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label>Password *</label>
                <div className="input-with-icon">
                  <span className="material-symbols-outlined">lock</span>
                  <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Create a password (min. 6 characters)"
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Confirm Password *</label>
                <div className="input-with-icon">
                  <span className="material-symbols-outlined">lock</span>
                  <input
                    type="password"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    placeholder="Confirm your password"
                    required
                  />
                </div>
              </div>

              <div className="form-checkbox">
                <input
                  type="checkbox"
                  name="agreeTerms"
                  id="agreeTerms"
                  checked={formData.agreeTerms}
                  onChange={handleChange}
                />
                <label htmlFor="agreeTerms">
                  I agree to the <Link to="/legal">Terms of Service</Link> and <Link to="/legal">Privacy Policy</Link>
                </label>
              </div>

              <button type="submit" disabled={loading} className="auth-button">
                {loading ? 'Creating Account...' : 'Create Account'}
                <span className="material-symbols-outlined">arrow_forward</span>
              </button>
            </form>

            <div className="auth-alternate">
              <p>Already have an account? <Link to="/login">Sign In</Link></p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;