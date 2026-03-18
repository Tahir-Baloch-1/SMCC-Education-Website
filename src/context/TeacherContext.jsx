import React, { createContext, useState, useContext, useEffect } from 'react';

const TeacherContext = createContext();

export const useTeacher = () => {
  return useContext(TeacherContext);
};

export const TeacherProvider = ({ children }) => {
  const [teacher, setTeacher] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const teacherData = localStorage.getItem('smcc_teacher');
    if (teacherData) {
      setTeacher(JSON.parse(teacherData));
    }
    setLoading(false);
  }, []);

  const login = (email, password) => {
    // Demo teacher login
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (email === 'teacher@gmail.com' && password === 'password') {
          const teacher = {
            id: 1,
            name: 'Tahir Ali',
            email: email,
            role: 'Senior Instructor',
            department: 'Web & Application Developer',
            joinDate: '2020-01-15'
          };
          localStorage.setItem('smcc_teacher', JSON.stringify(teacher));
          setTeacher(teacher);
          resolve(teacher);
        } else {
          reject(new Error('Invalid credentials'));
        }
      }, 1000);
    });
  };

  const logout = () => {
    localStorage.removeItem('smcc_teacher');
    setTeacher(null);
  };

  const value = {
    teacher,
    login,
    logout,
    loading
  };

  return (
    <TeacherContext.Provider value={value}>
      {!loading && children}
    </TeacherContext.Provider>
  );
};