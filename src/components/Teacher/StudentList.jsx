import React, { useState } from 'react';

const StudentList = ({ students, onSelectStudent }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCourse, setFilterCourse] = useState('all');
  const [filterBatch, setFilterBatch] = useState('all');

  const courses = ['all', ...new Set(students.map(s => s.course))];
  const batches = ['all', ...new Set(students.map(s => s.batch))];

  const filteredStudents = students.filter(student => {
    const matchesSearch = student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         student.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCourse = filterCourse === 'all' || student.course === filterCourse;
    const matchesBatch = filterBatch === 'all' || student.batch === filterBatch;
    return matchesSearch && matchesCourse && matchesBatch;
  });

  const getAttendanceColor = (percentage) => {
    if (percentage >= 90) return 'success';
    if (percentage >= 75) return 'warning';
    return 'danger';
  };

  return (
    <div className="student-list-container">
      <div className="list-header">
        <h2>Students Management</h2>
        <div className="header-actions">
          <button className="btn btn-primary">
            <span className="material-symbols-outlined">add</span>
            Add New Student
          </button>
          <button className="btn btn-outline">
            <span className="material-symbols-outlined">download</span>
            Export List
          </button>
        </div>
      </div>

      <div className="filters-bar">
        <div className="search-box">
          <span className="material-symbols-outlined">search</span>
          <input
            type="text"
            placeholder="Search by name or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="filter-group">
          <select value={filterCourse} onChange={(e) => setFilterCourse(e.target.value)}>
            <option value="all">All Courses</option>
            {courses.filter(c => c !== 'all').map(course => (
              <option key={course} value={course}>{course}</option>
            ))}
          </select>

          <select value={filterBatch} onChange={(e) => setFilterBatch(e.target.value)}>
            <option value="all">All Batches</option>
            {batches.filter(b => b !== 'all').map(batch => (
              <option key={batch} value={batch}>{batch}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="students-grid">
        {filteredStudents.map(student => (
          <div 
            key={student.id} 
            className="student-card"
            onClick={() => onSelectStudent(student)}
          >
            <div className="student-card-header">
              <div className="student-avatar-large">
                {student.photo ? (
                  <img src={student.photo} alt={student.name} />
                ) : (
                  <span className="material-symbols-outlined">person</span>
                )}
              </div>
              <div className="student-info">
                <h3>{student.name}</h3>
                <p>{student.email}</p>
              </div>
            </div>

            <div className="student-details">
              <div className="detail-item">
                <span className="material-symbols-outlined">school</span>
                <span>{student.course}</span>
              </div>
              <div className="detail-item">
                <span className="material-symbols-outlined">schedule</span>
                <span>{student.batch}</span>
              </div>
              <div className="detail-item">
                <span className="material-symbols-outlined">event</span>
                <span>Enrolled: {student.enrollmentDate}</span>
              </div>
            </div>

            <div className="attendance-progress">
              <div className="progress-header">
                <span>Attendance</span>
                <span className={`percentage-${getAttendanceColor(student.attendancePercentage)}`}>
                  {student.attendancePercentage}%
                </span>
              </div>
              <div className="progress-bar">
                <div 
                  className={`progress-fill fill-${getAttendanceColor(student.attendancePercentage)}`}
                  style={{ width: `${student.attendancePercentage}%` }}
                ></div>
              </div>
              <div className="attendance-stats">
                <span>{student.attendedClasses} classes attended</span>
                <span>out of {student.totalClasses}</span>
              </div>
            </div>

            <button className="view-details-btn">
              View Full Details
              <span className="material-symbols-outlined">arrow_forward</span>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StudentList;