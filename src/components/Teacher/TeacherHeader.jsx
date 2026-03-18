import React from 'react';

const TeacherHeader = ({ teacher, onLogout }) => {
  return (
    <header className="teacher-header">
      <div className="header-search">
        <span className="material-symbols-outlined">search</span>
        <input 
          type="text" 
          placeholder="Search students, attendance, reports..." 
          className="search-input"
        />
      </div>

      <div className="header-actions">
        <button className="notification-btn">
          <span className="material-symbols-outlined">notifications</span>
          <span className="notification-badge">3</span>
        </button>

        <div className="teacher-profile">
          <div className="profile-avatar">
            <span className="material-symbols-outlined">account_circle</span>
          </div>
          <div className="profile-info">
            <p className="profile-name">{teacher.name}</p>
            <p className="profile-role">{teacher.role}</p>
          </div>
          <button className="logout-btn" onClick={onLogout}>
            <span className="material-symbols-outlined">logout</span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default TeacherHeader;