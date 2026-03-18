import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAdmin } from '../../context/AdminContext';

const AdminPrivateRoute = ({ children }) => {
  const { admin } = useAdmin();
  const location = useLocation();

  if (!admin) {
    return <Navigate to="/admin-login" state={{ from: location }} replace />;
  }

  return children;
};

export default AdminPrivateRoute;