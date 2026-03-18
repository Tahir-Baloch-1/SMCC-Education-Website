import React, { createContext, useState, useContext, useEffect } from 'react';

const AdminContext = createContext();

export const useAdmin = () => {
  return useContext(AdminContext);
};

export const AdminProvider = ({ children }) => {
  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);
  const [students, setStudents] = useState([]);
  const [teachers, setTeachers] = useState([]);

  useEffect(() => {
    const adminData = localStorage.getItem('smcc_admin');
    const adminDb = localStorage.getItem('smcc_admin_data');
    
    if (adminData) {
      setAdmin(JSON.parse(adminData));
    }
    
    if (adminDb) {
      const data = JSON.parse(adminDb);
      setStudents(data.students || []);
      setTeachers(data.teachers || []);
    }
    
    setLoading(false);
  }, []);

  const login = (email, password) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (email === 'admin@smcc.edu' && password === 'admin123') {
          const admin = {
            id: 1,
            name: 'System Administrator',
            email: email,
            role: 'Super Admin',
            permissions: ['all']
          };
          localStorage.setItem('smcc_admin', JSON.stringify(admin));
          setAdmin(admin);
          resolve(admin);
        } else {
          reject(new Error('Invalid admin credentials'));
        }
      }, 1000);
    });
  };

  const logout = () => {
    localStorage.removeItem('smcc_admin');
    setAdmin(null);
  };

  // Get all students
  const getAllStudents = () => {
    const adminDb = JSON.parse(localStorage.getItem('smcc_admin_data') || '{}');
    return adminDb.students || [];
  };

  // Get student by ID
  const getStudentById = (id) => {
    const students = getAllStudents();
    return students.find(s => s.id === id);
  };

  const value = {
    admin,
    login,
    logout,
    loading,
    students: getAllStudents(),
    getStudentById
  };

  return (
    <AdminContext.Provider value={value}>
      {!loading && children}
    </AdminContext.Provider>
  );
};