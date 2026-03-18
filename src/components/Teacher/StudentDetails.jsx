import React from 'react';

const StudentDetails = ({ student, onClose }) => {
  const getStatusIcon = (status) => {
    switch(status) {
      case 'present': return 'check_circle';
      case 'late': return 'schedule';
      case 'absent': return 'cancel';
      default: return 'help';
    }
  };

  return (
    <div className="student-details-modal">
      <div className="modal-overlay" onClick={onClose}></div>
      <div className="modal-content">
        <button className="modal-close" onClick={onClose}>
          <span className="material-symbols-outlined">close</span>
        </button>

        <div className="student-profile-header">
          <div className="profile-image-large">
            {student.photo ? (
              <img src={student.photo} alt={student.name} />
            ) : (
              <span className="material-symbols-outlined">person</span>
            )}
          </div>
          <div>
            <h2>{student.name}</h2>
            <p className="student-email">{student.email}</p>
            <p className="student-course-badge">{student.course}</p>
          </div>
        </div>

        <div className="student-info-grid">
          <div className="info-card">
            <h3>Personal Information</h3>
            <div className="info-row">
              <span>Phone:</span>
              <span>{student.phone}</span>
            </div>
            <div className="info-row">
              <span>Address:</span>
              <span>{student.address}</span>
            </div>
            <div className="info-row">
              <span>Enrollment Date:</span>
              <span>{student.enrollmentDate}</span>
            </div>
          </div>

          <div className="info-card">
            <h3>Academic Information</h3>
            <div className="info-row">
              <span>Course:</span>
              <span>{student.course}</span>
            </div>
            <div className="info-row">
              <span>Batch:</span>
              <span>{student.batch}</span>
            </div>
            <div className="info-row">
              <span>Attendance:</span>
              <span className={`percentage-large ${
                student.attendancePercentage >= 90 ? 'text-success' :
                student.attendancePercentage >= 75 ? 'text-warning' : 'text-danger'
              }`}>
                {student.attendancePercentage}%
              </span>
            </div>
          </div>
        </div>

        <div className="attendance-history">
          <h3>Attendance History (Last 7 Days)</h3>
          <div className="history-grid">
            {student.attendance.map((record, index) => (
              <div key={index} className="history-day">
                <span className="history-date">
                  {new Date(record.date).toLocaleDateString('en-US', { weekday: 'short' })}
                </span>
                <span className={`history-status status-${record.status}`}>
                  <span className="material-symbols-outlined">
                    {getStatusIcon(record.status)}
                  </span>
                  {record.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="modal-actions">
          <button className="btn btn-primary">
            <span className="material-symbols-outlined">message</span>
            Send Message
          </button>
          <button className="btn btn-outline">
            <span className="material-symbols-outlined">edit</span>
            Edit Details
          </button>
        </div>
      </div>
    </div>
  );
};

export default StudentDetails;