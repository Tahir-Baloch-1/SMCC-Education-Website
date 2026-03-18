import React from 'react';

const AttendanceChart = ({ students }) => {
  // Group students by course
  const courseStats = students.reduce((acc, student) => {
    if (!acc[student.course]) {
      acc[student.course] = {
        total: 0,
        attended: 0,
        students: 0
      };
    }
    acc[student.course].total += student.totalClasses;
    acc[student.course].attended += student.attendedClasses;
    acc[student.course].students += 1;
    return acc;
  }, {});

  return (
    <div className="attendance-chart">
      <h2>Attendance Overview</h2>
      
      <div className="chart-container">
        {Object.entries(courseStats).map(([course, stats]) => {
          const percentage = Math.round((stats.attended / stats.total) * 100);
          return (
            <div key={course} className="chart-bar-item">
              <div className="bar-label">
                <span className="course-name">{course}</span>
                <span className="course-percentage">{percentage}%</span>
              </div>
              <div className="bar-container">
                <div 
                  className="bar-fill"
                  style={{ 
                    width: `${percentage}%`,
                    backgroundColor: percentage >= 90 ? '#10b981' :
                                   percentage >= 75 ? '#f59e0b' : '#ef4444'
                  }}
                ></div>
              </div>
              <div className="bar-stats">
                <span>{stats.attended}/{stats.total} classes</span>
                <span>{stats.students} students</span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="chart-legend">
        <div className="legend-item">
          <span className="legend-color" style={{ backgroundColor: '#10b981' }}></span>
          <span>Excellent (≥90%)</span>
        </div>
        <div className="legend-item">
          <span className="legend-color" style={{ backgroundColor: '#f59e0b' }}></span>
          <span>Good (75-89%)</span>
        </div>
        <div className="legend-item">
          <span className="legend-color" style={{ backgroundColor: '#ef4444' }}></span>
          <span>Needs Improvement (&lt;75%)</span>
        </div>
      </div>
    </div>
  );
};

export default AttendanceChart;