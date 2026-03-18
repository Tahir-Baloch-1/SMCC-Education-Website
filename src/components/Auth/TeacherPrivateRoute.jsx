import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useTeacher } from '../../context/TeacherContext';

const TeacherPrivateRoute = ({ children }) => {
  const { teacher } = useTeacher();
  const location = useLocation();

  if (!teacher) {
    return <Navigate to="/teacher-login" state={{ from: location }} replace />;
  }

  return children;
};

export default TeacherPrivateRoute;