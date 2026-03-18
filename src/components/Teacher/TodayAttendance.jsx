import React from 'react';

const TodayAttendance = ({ attendance, date, setDate, onStatusChange }) => {
  const getStatusIcon = (status) => {
    switch(status) {
      case 'present': return 'check_circle';
      case 'late': return 'schedule';
      case 'absent': return 'cancel';
      default: return 'help';
    }
  };

  return (
    <div className="today-attendance">
      <div className="attendance-header">
        <div>
          <h2>Today's Attendance</h2>
          <p className="date-display">{new Date(date).toLocaleDateString('en-US', { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
          })}</p>
        </div>
        <div className="date-picker">
          <label>Select Date:</label>
          <input 
            type="date" 
            value={date} 
            onChange={(e) => setDate(e.target.value)}
          />
        </div>
      </div>

      <div className="attendance-summary">
        <div className="summary-item present">
          <span className="material-symbols-outlined">check_circle</span>
          <div>
            <p className="summary-label">Present</p>
            <p className="summary-count">{attendance.filter(a => a.status === 'present').length}</p>
          </div>
        </div>
        <div className="summary-item late">
          <span className="material-symbols-outlined">schedule</span>
          <div>
            <p className="summary-label">Late</p>
            <p className="summary-count">{attendance.filter(a => a.status === 'late').length}</p>
          </div>
        </div>
        <div className="summary-item absent">
          <span className="material-symbols-outlined">cancel</span>
          <div>
            <p className="summary-label">Absent</p>
            <p className="summary-count">{attendance.filter(a => a.status === 'absent').length}</p>
          </div>
        </div>
      </div>

      <div className="attendance-list">
        <h3>Student List</h3>
        {attendance.map(student => (
          <div key={student.id} className="attendance-row">
            <div className="student-info">
              <div className="student-avatar">
                {student.photo ? (
                  <img src={student.photo} alt={student.name} />
                ) : (
                  <span className="material-symbols-outlined">person</span>
                )}
              </div>
              <div>
                <p className="student-name">{student.name}</p>
                <p className="student-course">{student.course} • {student.batch}</p>
              </div>
            </div>
            
            <div className="attendance-actions">
              <span className={`status-indicator status-${student.status}`}>
                <span className="material-symbols-outlined">
                  {getStatusIcon(student.status)}
                </span>
                {student.status}
              </span>
              
              <select 
                className="status-dropdown"
                defaultValue={student.status}
                onChange={(e) => onStatusChange(student.id, e.target.value)}
              >
                <option value="present">Present</option>
                <option value="late">Late</option>
                <option value="absent">Absent</option>
              </select>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TodayAttendance;