import React, { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  return useContext(AuthContext);
};

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [users, setUsers] = useState([]);

  // Load users and current user from localStorage on mount
  useEffect(() => {
    const storedUsers = localStorage.getItem('smcc_users');
    if (storedUsers) {
      setUsers(JSON.parse(storedUsers));
    }

    const user = localStorage.getItem('smcc_current_user');
    if (user) {
      setCurrentUser(JSON.parse(user));
    }
    setLoading(false);
  }, []);

  // Signup function - only creates account, doesn't login
  const signup = (userData) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        // Check if user already exists
        const existingUsers = JSON.parse(localStorage.getItem('smcc_users') || '[]');
        const userExists = existingUsers.find(u => u.email === userData.email);
        
        if (userExists) {
          reject(new Error('User already exists with this email'));
          return;
        }

        // Create new user
        const newUser = {
          id: Date.now(),
          name: userData.name,
          email: userData.email,
          password: userData.password, // In real app, this would be hashed
          phone: userData.phone || '',
          course: userData.course || '',
          batch: userData.batch || '',
          enrolledCourses: [],
          attendance: [],
          assignments: [],
          createdAt: new Date().toISOString(),
          role: 'student'
        };

        // Save to users list
        const updatedUsers = [...existingUsers, newUser];
        localStorage.setItem('smcc_users', JSON.stringify(updatedUsers));
        setUsers(updatedUsers);

        // Also save to admin database
        saveToAdminDatabase(newUser);

        resolve({ message: 'Account created successfully! Please login.' });
      }, 1000);
    });
  };

  // Login function - checks credentials and sets current user
  const login = (email, password) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const storedUsers = JSON.parse(localStorage.getItem('smcc_users') || '[]');
        const user = storedUsers.find(u => u.email === email && u.password === password);
        
        if (user) {
          // Don't store password in current user session
          const { password, ...safeUser } = user;
          localStorage.setItem('smcc_current_user', JSON.stringify(safeUser));
          setCurrentUser(safeUser);
          resolve(safeUser);
        } else {
          reject(new Error('Invalid email or password'));
        }
      }, 1000);
    });
  };

  // Save user to admin database
  const saveToAdminDatabase = (user) => {
    // Get existing students from admin data
    const adminData = JSON.parse(localStorage.getItem('smcc_admin_data') || '{}');
    const students = adminData.students || [];
    
    // Add new student
    const newStudent = {
      id: user.id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      course: user.course,
      batch: user.batch,
      enrollmentDate: user.createdAt,
      fees: 'pending',
      attendance: 0,
      lastActive: new Date().toISOString().split('T')[0]
    };
    
    students.push(newStudent);
    adminData.students = students;
    localStorage.setItem('smcc_admin_data', JSON.stringify(adminData));
  };

  // Logout function - clears current user only
  const logout = () => {
    localStorage.removeItem('smcc_current_user');
    setCurrentUser(null);
    // Don't clear users list
  };

  const value = {
    currentUser,
    login,
    signup,
    logout,
    loading,
    users
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};