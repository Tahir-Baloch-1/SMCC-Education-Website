import React from 'react';

const TeacherSidebar = ({ activeTab, setActiveTab }) => {
  const menuItems = [
    { id: 'dashboard', icon: 'dashboard', label: 'Dashboard' },
    { id: 'students', icon: 'groups', label: 'Students' },
    { id: 'attendance', icon: 'event_available', label: 'Attendance' },
    { id: 'reports', icon: 'assessment', label: 'Reports' },
    { id: 'schedule', icon: 'calendar_month', label: 'Schedule' },
    { id: 'messages', icon: 'chat', label: 'Messages' },
  ];

  return (
    <aside className="teacher-sidebar">
      <div className="sidebar-header">
        <div className="sidebar-logo">
          <span className="material-symbols-outlined">school</span>
          <h2>SMCC</h2>
        </div>
        <p className="sidebar-subtitle">Teacher Portal</p>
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
          </button>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="teacher-info-mini">
          <div className="teacher-avatar-mini">
            <span className="material-symbols-outlined">person</span>
          </div>
          <div>
            <p className="teacher-name">Dr. Praveen</p>
            <p className="teacher-role">Instructor</p>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default TeacherSidebar;