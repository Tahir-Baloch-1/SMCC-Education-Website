import React from 'react';

const AdminSidebar = ({ activeTab, setActiveTab }) => {
  const menuItems = [
    { id: 'dashboard', icon: 'dashboard', label: 'Dashboard' },
    { id: 'teachers', icon: 'school', label: 'Teachers' },
    { id: 'students', icon: 'groups', label: 'Students' },
    { id: 'courses', icon: 'menu_book', label: 'Courses' },
    { id: 'fees', icon: 'payments', label: 'Fees' },
    { id: 'reports', icon: 'assessment', label: 'Reports' },
    { id: 'settings', icon: 'settings', label: 'Settings' },
  ];

  return (
    <aside className="admin-sidebar">
      <div className="sidebar-header">
        <div className="sidebar-logo">
          <span className="material-symbols-outlined">admin_panel_settings</span>
          <div>
            <h2>SMCC Admin</h2>
            <p className="sidebar-subtitle">v2.0</p>
          </div>
        </div>
      </div>

      <nav className="sidebar-nav">
        {menuItems.map(item => (
          <button
            key={item.id}
            className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
            onClick={() => setActiveTab(item.id)}
          >
            <span className="material-symbols-outlined">{item.icon}</span>
            <span>{item.label}</span>
            {item.id === 'fees' && (
              <span className="nav-badge">3</span>
            )}
          </button>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="admin-info">
          <div className="admin-avatar">
            <span className="material-symbols-outlined">admin_panel_settings</span>
          </div>
          <div>
            <p className="admin-name">Admin</p>
            <p className="admin-role">Super Admin</p>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default AdminSidebar;