import React, { useState } from 'react';
import toast from 'react-hot-toast';

const AdminHeader = ({ admin, onSearch }) => {
  const [searchValue, setSearchValue] = useState('');
  const [notifications] = useState([
    { id: 1, text: 'New teacher joined', time: '5 min ago', read: false },
    { id: 2, text: 'Fee payment received', time: '1 hour ago', read: false },
    { id: 3, text: 'System update completed', time: '2 hours ago', read: true },
  ]);

  const handleSearch = (e) => {
    setSearchValue(e.target.value);
    onSearch?.(e.target.value);
  };

  const handleNotification = () => {
    toast.success('🔔 Notifications updated');
  };

  return (
    <header className="admin-header">
      <div className="header-search">
        <span className="material-symbols-outlined">search</span>
        <input 
          type="text" 
          placeholder="Search teachers, students, fees..." 
          value={searchValue}
          onChange={handleSearch}
        />
        {searchValue && (
          <button className="clear-search" onClick={() => handleSearch({ target: { value: '' } })}>
            <span className="material-symbols-outlined">close</span>
          </button>
        )}
      </div>

      <div className="header-actions">
        <div className="notification-dropdown">
          <button className="notification-btn" onClick={handleNotification}>
            <span className="material-symbols-outlined">notifications</span>
            <span className="badge">{notifications.filter(n => !n.read).length}</span>
          </button>
        </div>

        <div className="admin-profile">
          <div className="profile-icon">
            <span className="material-symbols-outlined">admin_panel_settings</span>
          </div>
          <div className="profile-info">
            <p className="name">{admin.name}</p>
            <p className="role">{admin.role}</p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default AdminHeader;