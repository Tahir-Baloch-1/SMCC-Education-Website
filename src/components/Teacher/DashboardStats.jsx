import React from 'react';

const DashboardStats = ({ stats }) => {
  const statCards = [
    {
      title: 'Total Students',
      value: stats.totalStudents,
      icon: 'groups',
      color: 'primary',
      change: '+12%'
    },
    {
      title: 'Present Today',
      value: stats.presentToday,
      icon: 'check_circle',
      color: 'success',
      change: `${stats.presentToday} students`
    },
    {
      title: 'Late Today',
      value: stats.lateToday,
      icon: 'schedule',
      color: 'warning',
      change: 'Need attention'
    },
    {
      title: 'Absent Today',
      value: stats.absentToday,
      icon: 'cancel',
      color: 'danger',
      change: `${stats.absentToday} absent`
    },
    {
      title: 'Avg Attendance',
      value: `${stats.averageAttendance}%`,
      icon: 'trending_up',
      color: 'info',
      change: 'This month'
    }
  ];

  return (
    <div className="stats-grid">
      {statCards.map((stat, index) => (
        <div key={index} className={`stat-card-large stat-${stat.color}`}>
          <div className="stat-icon">
            <span className="material-symbols-outlined">{stat.icon}</span>
          </div>
          <div className="stat-details">
            <h3>{stat.title}</h3>
            <p className="stat-value">{stat.value}</p>
            <p className="stat-change">{stat.change}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default DashboardStats;