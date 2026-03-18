import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import { TeacherProvider } from './context/TeacherContext';
import { AdminProvider } from './context/AdminContext';

import PrivateRoute from './components/Auth/PrivateRoute';
import TeacherPrivateRoute from './components/Auth/TeacherPrivateRoute';
import AdminPrivateRoute from './components/Auth/AdminPrivateRoute';

// Pages
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import CoursesPage from './pages/CoursesPage';
import CommunityPage from './pages/CommunityPage';
import ContactPage from './pages/ContactPage';
import LegalPage from './pages/LegalPage';
import StudentPortalPage from './pages/StudentPortalPage';
import Login from './components/Auth/Login';
import Signup from './components/Auth/Signup';

// Teacher Pages
import TeacherLogin from './components/Auth/TeacherLogin';
import TeacherPortalPage from './pages/TeacherPortalPage';

// Admin Pages
import AdminLogin from './components/Auth/AdminLogin';
import AdminPortalPage from './pages/AdminPortalPage';

function App() {
  return (
    <AuthProvider>
      <TeacherProvider>
        <AdminProvider>
          <Router>
            
            <Toaster 
              position="top-right"
              toastOptions={{
                duration: 4000,
                style: {
                  background: '#363636',
                  color: '#fff',
                  borderRadius: '0.5rem',
                  padding: '1rem',
                },
                success: {
                  duration: 3000,
                  icon: '✅',
                  style: {
                    background: '#10b981',
                  },
                },
                error: {
                  duration: 4000,
                  icon: '❌',
                  style: {
                    background: '#ef4444',
                  },
                },
                loading: {
                  duration: Infinity,
                  style: {
                    background: '#3b82f6',
                  },
                },
              }}
            />
            
            <div className="App">
              <Routes>
                {/* Public Routes */}
                <Route path="/" element={<HomePage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/courses" element={<CoursesPage />} />
                <Route path="/community" element={<CommunityPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/legal" element={<LegalPage />} />
                
                {/* Auth Routes */}
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />
                
                {/* Student Portal (Protected) */}
                <Route path="/portal" element={
                  <PrivateRoute>
                    <StudentPortalPage />
                  </PrivateRoute>
                } />
                
                {/* Teacher Routes */}
                <Route path="/teacher-login" element={<TeacherLogin />} />
                <Route path="/teacher-portal" element={
                  <TeacherPrivateRoute>
                    <TeacherPortalPage />
                  </TeacherPrivateRoute>
                } />
                
                {/* Admin Routes */}
                <Route path="/admin-login" element={<AdminLogin />} />
                <Route path="/admin" element={
                  <AdminPrivateRoute>
                    <AdminPortalPage />
                  </AdminPrivateRoute>
                } />
                
                {/* 404 Redirect */}
                <Route path="*" element={<Navigate to="/" />} />
              </Routes>
            </div>
          </Router>
        </AdminProvider>
      </TeacherProvider>
    </AuthProvider>
  );
}

export default App;