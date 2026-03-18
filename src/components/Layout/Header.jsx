import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // Handle browser back button
  useEffect(() => {
    const handlePopState = () => {
      const user = localStorage.getItem('smcc_current_user');
      const teacher = localStorage.getItem('smcc_teacher');
      const admin = localStorage.getItem('smcc_admin');
      
      const currentPath = window.location.pathname;
      
      if (!user && currentPath.includes('/portal')) {
        navigate('/login', { replace: true });
      }
      if (!teacher && currentPath.includes('/teacher-portal')) {
        navigate('/teacher-login', { replace: true });
      }
      if (!admin && currentPath.includes('/admin')) {
        navigate('/admin-login', { replace: true });
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [navigate]);

  // Handle logout
  const handleLogout = async () => {
    try {
      await logout();
      localStorage.removeItem('smcc_current_user');
      localStorage.removeItem('smcc_teacher');
      localStorage.removeItem('smcc_admin');
      navigate('/', { replace: true });
      setIsMenuOpen(false);
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  // Close mobile menu on route change
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.classList.add('menu-open');
    } else {
      document.body.classList.remove('menu-open');
    }
    return () => document.body.classList.remove('menu-open');
  }, [isMenuOpen]);

  return (
    <header className="header">
      <div className="header-container">
        <div className="header-left">
          <Link to="/" className="logo" onClick={() => setIsMenuOpen(false)}>
            <div className="logo-icon">
              <span className="material-symbols-outlined">school</span>
            </div>
            <span className="logo-text">SMCC</span>
          </Link>
        </div>

        {/* Desktop Navigation */}
        <nav className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
          <Link to="/" className="nav-link" onClick={() => setIsMenuOpen(false)}>Home</Link>
          <Link to="/courses" className="nav-link" onClick={() => setIsMenuOpen(false)}>Courses</Link>
          <Link to="/community" className="nav-link" onClick={() => setIsMenuOpen(false)}>Community</Link>
          <Link to="/about" className="nav-link" onClick={() => setIsMenuOpen(false)}>About</Link>
          <Link to="/contact" className="nav-link" onClick={() => setIsMenuOpen(false)}>Contact</Link>
          
          {/* Desktop Teacher/Admin Links - Only when not logged in */}
          {!currentUser && (
            <>
              <Link to="/teacher-login" className="nav-link teacher-link" onClick={() => setIsMenuOpen(false)}>
                <span className="material-symbols-outlined">school</span>
                <span>Teacher</span>
              </Link>
              <Link to="/admin-login" className="nav-link admin-link" onClick={() => setIsMenuOpen(false)}>
                <span className="material-symbols-outlined">admin_panel_settings</span>
                <span>Admin</span>
              </Link>
            </>
          )}
        </nav>

        {/* Right Section */}
        <div className="header-right">
          {currentUser ? (
            // Logged in state
            <>
              <Link to="/portal" className="btn btn-primary desktop-only" onClick={() => setIsMenuOpen(false)}>
                Dashboard
              </Link>
              <button onClick={handleLogout} className="btn btn-outline desktop-only">Logout</button>
              <div className="user-avatar" title={currentUser.name}>
                <span className="material-symbols-outlined">person</span>
              </div>
            </>
          ) : (
            // Not logged in state - KEEP BUTTONS HERE FOR DESKTOP
            <>
              <Link to="/login" className="btn btn-outline desktop-only" onClick={() => setIsMenuOpen(false)}>
                Login
              </Link>
              <Link to="/signup" className="btn btn-primary desktop-only" onClick={() => setIsMenuOpen(false)}>
                Enroll Now
              </Link>
            </>
          )}
          
          {/* Hamburger Menu Button */}
          <button 
            className="menu-toggle" 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            <span className="material-symbols-outlined">
              {isMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Menu - Simple List */}
      {isMenuOpen && (
        <div className="mobile-menu-simple">
          <div className="mobile-links-container">
            {/* Main Navigation Links */}
            <Link to="/" className="mobile-simple-link" onClick={() => setIsMenuOpen(false)}>
              <span className="material-symbols-outlined">home</span>
              <span>Home</span>
            </Link>
            <Link to="/courses" className="mobile-simple-link" onClick={() => setIsMenuOpen(false)}>
              <span className="material-symbols-outlined">menu_book</span>
              <span>Courses</span>
            </Link>
            <Link to="/community" className="mobile-simple-link" onClick={() => setIsMenuOpen(false)}>
              <span className="material-symbols-outlined">groups</span>
              <span>Community</span>
            </Link>
            <Link to="/about" className="mobile-simple-link" onClick={() => setIsMenuOpen(false)}>
              <span className="material-symbols-outlined">info</span>
              <span>About</span>
            </Link>
            <Link to="/contact" className="mobile-simple-link" onClick={() => setIsMenuOpen(false)}>
              <span className="material-symbols-outlined">call</span>
              <span>Contact</span>
            </Link>
            
            <hr className="mobile-simple-divider" />
            
            {/* Teacher/Admin Links */}
            {!currentUser && (
              <>
                <Link to="/teacher-login" className="mobile-simple-link teacher" onClick={() => setIsMenuOpen(false)}>
                  <span className="material-symbols-outlined">school</span>
                  <span>Teacher Login</span>
                </Link>
                <Link to="/admin-login" className="mobile-simple-link admin" onClick={() => setIsMenuOpen(false)}>
                  <span className="material-symbols-outlined">admin_panel_settings</span>
                  <span>Admin Login</span>
                </Link>
              </>
            )}
            
            {/* LOGIN & ENROLL NOW BUTTONS - FOR MOBILE MENU */}
            {!currentUser ? (
              <>
                <hr className="mobile-simple-divider" />
                <Link to="/login" className="mobile-simple-link" onClick={() => setIsMenuOpen(false)}>
                  <span className="material-symbols-outlined">login</span>
                  <span>Login</span>
                </Link>
                <Link to="/signup" className="mobile-simple-link primary" onClick={() => setIsMenuOpen(false)}>
                  <span className="material-symbols-outlined">how_to_reg</span>
                  <span>Enroll Now</span>
                </Link>
              </>
            ) : (
              <>
                <hr className="mobile-simple-divider" />
                <Link to="/portal" className="mobile-simple-link primary" onClick={() => setIsMenuOpen(false)}>
                  <span className="material-symbols-outlined">dashboard</span>
                  <span>Dashboard</span>
                </Link>
                <button onClick={handleLogout} className="mobile-simple-link logout">
                  <span className="material-symbols-outlined">logout</span>
                  <span>Logout</span>
                </button>
              </>
            )}
            
            <div className="mobile-menu-footer">
              <p>© 2024 SMCC. All rights reserved.</p>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;