import React, { useState, useEffect } from 'react';
import { useTeacher } from '../context/TeacherContext';
import TeacherSidebar from '../components/Teacher/TeacherSidebar';
import TeacherHeader from '../components/Teacher/TeacherHeader';
import '../styles/teacher-portal.css';

const TeacherPortalPage = () => {
  const { teacher } = useTeacher();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [students, setStudents] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [assignments, setAssignments] = useState([]);
  const [messages, setMessages] = useState([]);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [qrCode, setQrCode] = useState(null);

  // Load teacher data
  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setStudents([
        { id: 1, name: 'Rahul Verma', email: 'rahul@smcc.edu', course: 'Web Development', batch: 'Morning', phone: '9876543210', attendance: 92, assignments: 8 },
        { id: 2, name: 'Priya Sharma', email: 'priya@smcc.edu', course: 'AI', batch: 'Evening', phone: '9876543211', attendance: 88, assignments: 7 },
        { id: 3, name: 'Arjun Das', email: 'arjun@smcc.edu', course: 'Freelancing', batch: 'Weekend', phone: '9876543212', attendance: 75, assignments: 5 },
        { id: 4, name: 'Neha Gupta', email: 'neha@smcc.edu', course: 'Web Development', batch: 'Evening', phone: '9876543213', attendance: 95, assignments: 9 },
        { id: 5, name: 'Vikram Singh', email: 'vikram@smcc.edu', course: 'AI', batch: 'Morning', phone: '9876543214', attendance: 82, assignments: 6 },
      ]);

      setAttendance([
        { id: 1, date: '2024-03-01', status: 'present' },
        { id: 2, date: '2024-03-02', status: 'present' },
        { id: 3, date: '2024-03-03', status: 'absent' },
        { id: 4, date: '2024-03-04', status: 'present' },
        { id: 5, date: '2024-03-05', status: 'late' },
      ]);

      setAssignments([
        { id: 1, title: 'React Components', student: 'Rahul Verma', submitted: true, marks: 92, date: '2024-03-07' },
        { id: 2, title: 'Python Basics', student: 'Priya Sharma', submitted: true, marks: 88, date: '2024-03-06' },
        { id: 3, title: 'Node.js API', student: 'Arjun Das', submitted: false, marks: null, date: '2024-03-05' },
      ]);

      setMessages([
        { id: 1, from: 'Rahul Verma', message: 'Question about assignment', date: '2024-03-07', read: false },
        { id: 2, from: 'Admin', message: 'Staff meeting tomorrow', date: '2024-03-06', read: true },
      ]);
    }, 1000);
  }, []);

  // Generate QR Code for attendance
  const generateQRCode = () => {
    const code = Math.random().toString(36).substring(2, 10).toUpperCase();
    setQrCode({
      code: code,
      expires: new Date(Date.now() + 15 * 60000).toLocaleTimeString() // 15 minutes expiry
    });
  };

  // Mark attendance via QR
  const markAttendanceViaQR = (studentId) => {
    alert(`Attendance marked for student ID: ${studentId} via QR code`);
  };

  // Manual attendance marking
  const markAttendanceManual = (studentId, status) => {
    alert(`Student ${studentId} marked as ${status} for ${selectedDate}`);
  };

  // Send message to student
  const sendMessage = (studentId) => {
    alert(`Opening message composer for student ${studentId}`);
  };

  // Grade assignment
  const gradeAssignment = (assignmentId) => {
    alert(`Grading interface for assignment ${assignmentId}`);
  };

  return (
    <div className="teacher-portal">
      <TeacherSidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <div className="teacher-main">
        <TeacherHeader teacher={teacher} />

        <div className="teacher-content">
          {activeTab === 'dashboard' && (
            <>
              {/* Stats Cards */}
              <div className="stats-grid">
                <div className="stat-card-large stat-primary">
                  <div className="stat-icon">
                    <span className="material-symbols-outlined">groups</span>
                  </div>
                  <div>
                    <h3>Total Students</h3>
                    <p className="stat-value">{students.length}</p>
                    <p className="stat-change">+2 this month</p>
                  </div>
                </div>

                <div className="stat-card-large stat-success">
                  <div className="stat-icon">
                    <span className="material-symbols-outlined">check_circle</span>
                  </div>
                  <div>
                    <h3>Present Today</h3>
                    <p className="stat-value">{students.filter((_, i) => i % 2 === 0).length}</p>
                    <p className="stat-change">75% attendance</p>
                  </div>
                </div>

                <div className="stat-card-large stat-warning">
                  <div className="stat-icon">
                    <span className="material-symbols-outlined">schedule</span>
                  </div>
                  <div>
                    <h3>Pending Grades</h3>
                    <p className="stat-value">{assignments.filter(a => !a.marks).length}</p>
                    <p className="stat-change">Need attention</p>
                  </div>
                </div>

                <div className="stat-card-large stat-info">
                  <div className="stat-icon">
                    <span className="material-symbols-outlined">message</span>
                  </div>
                  <div>
                    <h3>Unread Messages</h3>
                    <p className="stat-value">{messages.filter(m => !m.read).length}</p>
                    <p className="stat-change">From students</p>
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="quick-actions">
                <h2>Quick Actions</h2>
                <div className="action-buttons">
                  <button className="action-btn" onClick={generateQRCode}>
                    <span className="material-symbols-outlined">qr_code</span>
                    Generate QR Attendance
                  </button>
                  <button className="action-btn">
                    <span className="material-symbols-outlined">assignment</span>
                    Create Assignment
                  </button>
                  <button className="action-btn">
                    <span className="material-symbols-outlined">assessment</span>
                    Generate Report
                  </button>
                  <button className="action-btn">
                    <span className="material-symbols-outlined">campaign</span>
                    Announcement
                  </button>
                </div>
              </div>

              {qrCode && (
                <div className="qr-code-display">
                  <h3>Attendance QR Code</h3>
                  <div className="qr-box">
                    <div className="qr-placeholder">
                      <span className="material-symbols-outlined">qr_code_scanner</span>
                    </div>
                    <div className="qr-info">
                      <p><strong>Code:</strong> {qrCode.code}</p>
                      <p><strong>Expires:</strong> {qrCode.expires}</p>
                      <p className="qr-instruction">Students can scan this code to mark attendance</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Recent Activity */}
              <div className="recent-activity">
                <h2>Recent Activity</h2>
                <div className="activity-timeline">
                  <div className="timeline-item">
                    <span className="time">10:30 AM</span>
                    <span className="activity">Rahul Verma submitted React assignment</span>
                  </div>
                  <div className="timeline-item">
                    <span className="time">09:45 AM</span>
                    <span className="activity">Marked attendance for 15 students</span>
                  </div>
                  <div className="timeline-item">
                    <span className="time">Yesterday</span>
                    <span className="activity">Graded 5 assignments</span>
                  </div>
                </div>
              </div>
            </>
          )}

          {activeTab === 'attendance' && (
            <div className="attendance-full">
              <div className="attendance-header">
                <h2>Mark Attendance</h2>
                <div className="attendance-controls">
                  <input 
                    type="date" 
                    value={selectedDate} 
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="date-picker"
                  />
                  <button className="btn btn-primary" onClick={generateQRCode}>
                    <span className="material-symbols-outlined">qr_code</span>
                    Generate QR
                  </button>
                </div>
              </div>

              <div className="attendance-table-container">
                <table className="attendance-table">
                  <thead>
                    <tr>
                      <th>Student Name</th>
                      <th>Course</th>
                      <th>Batch</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {students.map(student => (
                      <tr key={student.id}>
                        <td>
                          <div className="student-info">
                            <span className="student-name">{student.name}</span>
                            <small>{student.email}</small>
                          </div>
                        </td>
                        <td>{student.course}</td>
                        <td>{student.batch}</td>
                        <td>
                          <select 
                            className="status-select"
                            onChange={(e) => markAttendanceManual(student.id, e.target.value)}
                            defaultValue=""
                          >
                            <option value="" disabled>Select</option>
                            <option value="present">Present</option>
                            <option value="late">Late</option>
                            <option value="absent">Absent</option>
                          </select>
                        </td>
                        <td>
                          <button className="icon-btn" onClick={() => markAttendanceViaQR(student.id)}>
                            <span className="material-symbols-outlined">qr_code_scanner</span>
                          </button>
                          <button className="icon-btn" onClick={() => sendMessage(student.id)}>
                            <span className="material-symbols-outlined">message</span>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'assignments' && (
            <div className="assignments-full">
              <div className="assignments-header">
                <h2>Assignments</h2>
                <button className="btn btn-primary">
                  <span className="material-symbols-outlined">add</span>
                  New Assignment
                </button>
              </div>

              <div className="assignments-grid">
                {assignments.map(assignment => (
                  <div key={assignment.id} className="assignment-card-teacher">
                    <div className="assignment-card-header">
                      <h3>{assignment.title}</h3>
                      <span className={`status-badge ${assignment.submitted ? 'submitted' : 'pending'}`}>
                        {assignment.submitted ? 'Submitted' : 'Pending'}
                      </span>
                    </div>
                    <p className="student-name">Student: {assignment.student}</p>
                    <p className="submission-date">Submitted: {assignment.date}</p>
                    {assignment.marks ? (
                      <p className="marks">Marks: {assignment.marks}/100</p>
                    ) : (
                      <button className="btn-primary" onClick={() => gradeAssignment(assignment.id)}>
                        Grade Assignment
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'students' && (
            <div className="students-full">
              <h2>My Students</h2>
              <div className="students-grid">
                {students.map(student => (
                  <div key={student.id} className="student-card">
                    <div className="student-card-header">
                      <div className="student-avatar">
                        <span className="material-symbols-outlined">account_circle</span>
                      </div>
                      <div>
                        <h3>{student.name}</h3>
                        <p>{student.email}</p>
                      </div>
                    </div>
                    <div className="student-details">
                      <p><strong>Course:</strong> {student.course}</p>
                      <p><strong>Batch:</strong> {student.batch}</p>
                      <p><strong>Phone:</strong> {student.phone}</p>
                      <div className="progress-bars">
                        <p>Attendance: {student.attendance}%</p>
                        <div className="progress-bar-container">
                          <div className="progress-bar" style={{ width: `${student.attendance}%` }}></div>
                        </div>
                        <p>Assignments: {student.assignments}/10</p>
                        <div className="progress-bar-container">
                          <div className="progress-bar" style={{ width: `${student.assignments * 10}%` }}></div>
                        </div>
                      </div>
                    </div>
                    <div className="student-actions">
                      <button className="btn-outline" onClick={() => sendMessage(student.id)}>
                        Message
                      </button>
                      <button className="btn-outline">View Details</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'reports' && (
            <div className="reports-full">
              <h2>Generate Reports</h2>
              <div className="reports-grid">
                <div className="report-card">
                  <span className="material-symbols-outlined">assessment</span>
                  <h3>Monthly Attendance Report</h3>
                  <p>Generate detailed attendance report for all students</p>
                  <button className="btn-primary">Generate</button>
                </div>
                <div className="report-card">
                  <span className="material-symbols-outlined">grading</span>
                  <h3>Grade Sheet</h3>
                  <p>Export all assignments grades</p>
                  <button className="btn-primary">Generate</button>
                </div>
                <div className="report-card">
                  <span className="material-symbols-outlined">trending_up</span>
                  <h3>Performance Analysis</h3>
                  <p>View student performance trends</p>
                  <button className="btn-primary">Generate</button>
                </div>
                <div className="report-card">
                  <span className="material-symbols-outlined">download</span>
                  <h3>Export Data</h3>
                  <p>Download complete class data in Excel</p>
                  <button className="btn-primary">Export</button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TeacherPortalPage;