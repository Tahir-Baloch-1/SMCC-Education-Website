import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import Header from '../components/Layout/Header';
import Footer from '../components/Layout/Footer';
import toast from 'react-hot-toast';
import '../styles/student-portal.css';

const StudentPortalPage = () => {
  const { currentUser } = useAuth();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [attendance, setAttendance] = useState([]);
  const [assignments, setAssignments] = useState([]);
  const [messages, setMessages] = useState([]);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedAssignment, setSelectedAssignment] = useState(null);
  const [showMessageModal, setShowMessageModal] = useState(false);
  const [messageRecipient, setMessageRecipient] = useState(null);

  // Load student data
  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setCourses([
        { 
          id: 1, 
          name: 'Web Development', 
          progress: 65, 
          teacher: 'Dr. Praveen', 
          nextClass: '2024-03-10 10:00 AM',
          materials: ['React Basics', 'Node.js Intro', 'Database Design'],
          completed: ['HTML/CSS', 'JavaScript']
        },
        { 
          id: 2, 
          name: 'Artificial Intelligence', 
          progress: 30, 
          teacher: 'Dr. Sarah', 
          nextClass: '2024-03-11 02:00 PM',
          materials: ['Python Basics', 'ML Algorithms', 'Neural Networks'],
          completed: ['Python Intro']
        }
      ]);

      setAttendance([
        { date: '2024-03-01', status: 'present', course: 'Web Development' },
        { date: '2024-03-02', status: 'present', course: 'Web Development' },
        { date: '2024-03-03', status: 'absent', course: 'AI' },
        { date: '2024-03-04', status: 'present', course: 'Web Development' },
        { date: '2024-03-05', status: 'late', course: 'AI' },
        { date: '2024-03-06', status: 'present', course: 'Web Development' },
        { date: '2024-03-07', status: 'present', course: 'AI' },
      ]);

      setAssignments([
        { 
          id: 1, 
          title: 'React Components', 
          course: 'Web Development', 
          dueDate: '2024-03-15', 
          status: 'pending',
          marks: null,
          description: 'Create a reusable React component library',
          totalMarks: 100
        },
        { 
          id: 2, 
          title: 'Python Basics', 
          course: 'AI', 
          dueDate: '2024-03-12', 
          status: 'submitted',
          marks: 85,
          description: 'Implement basic Python programs',
          totalMarks: 100,
          feedback: 'Good work! Try to optimize the code.'
        },
        { 
          id: 3, 
          title: 'Node.js API', 
          course: 'Web Development', 
          dueDate: '2024-03-10', 
          status: 'graded',
          marks: 92,
          description: 'Build a REST API with Node.js',
          totalMarks: 100,
          feedback: 'Excellent API design!'
        },
      ]);

      setMessages([
        { 
          id: 1, 
          from: 'Dr. Praveen', 
          message: 'Great work on your project! Keep it up.',
          date: '2024-03-07', 
          read: false,
          type: 'teacher'
        },
        { 
          id: 2, 
          from: 'Admin', 
          message: 'Fee payment reminder for March 2024',
          date: '2024-03-06', 
          read: true,
          type: 'admin'
        },
        { 
          id: 3, 
          from: 'Dr. Sarah', 
          message: 'AI class postponed to 3 PM tomorrow',
          date: '2024-03-05', 
          read: true,
          type: 'teacher'
        },
      ]);

      setLoading(false);
    }, 1000);
  }, []);

  // Handle QR Code Scan
  const handleQRScan = () => {
    toast.custom((t) => (
      <div className="qr-scanner-modal">
        <div className="qr-header">
          <span className="material-symbols-outlined">qr_code_scanner</span>
          <h3>Scan Attendance QR</h3>
        </div>
        <div className="qr-scanner">
          <div className="scanner-frame">
            <div className="scan-line"></div>
            <span className="material-symbols-outlined">qr_code</span>
          </div>
          <p className="scan-instruction">Position QR code within the frame</p>
        </div>
        <div className="qr-actions">
          <button className="btn-primary" onClick={() => {
            toast.dismiss(t.id);
            // Simulate successful scan
            setTimeout(() => {
              toast.success('✅ Attendance marked successfully!', {
                duration: 3000
              });
              // Add attendance record
              const newAttendance = {
                date: new Date().toISOString().split('T')[0],
                status: 'present',
                course: 'Web Development'
              };
              setAttendance([newAttendance, ...attendance]);
            }, 1500);
          }}>
            Simulate Scan
          </button>
          <button className="btn-outline" onClick={() => toast.dismiss(t.id)}>
            Cancel
          </button>
        </div>
      </div>
    ), { duration: Infinity });
  };

  // Handle Assignment Submission
  const handleSubmitAssignment = (assignment) => {
    toast.custom((t) => (
      <div className="assignment-modal">
        <h3>Submit Assignment: {assignment.title}</h3>
        <p className="assignment-desc">{assignment.description}</p>
        
        <div className="form-group">
          <label>Your Answer / File</label>
          <textarea 
            placeholder="Write your answer here..."
            rows="5"
            className="assignment-input"
          ></textarea>
        </div>

        <div className="form-group">
          <label>Attach File (Optional)</label>
          <input type="file" className="file-input" />
        </div>

        <div className="modal-actions">
          <button className="btn-primary" onClick={() => {
            toast.dismiss(t.id);
            // Update assignment status
            setAssignments(assignments.map(a => 
              a.id === assignment.id 
                ? {...a, status: 'submitted'} 
                : a
            ));
            toast.success('✅ Assignment submitted successfully!');
          }}>
            Submit Assignment
          </button>
          <button className="btn-outline" onClick={() => toast.dismiss(t.id)}>
            Cancel
          </button>
        </div>
      </div>
    ), { duration: Infinity });
  };

  // Handle Send Message
  const handleSendMessage = (recipient = null) => {
    if (recipient) {
      setMessageRecipient(recipient);
    }
    setShowMessageModal(true);

    toast.custom((t) => (
      <div className="message-modal">
        <h3>New Message</h3>
        
        <div className="form-group">
          <label>To</label>
          <select className="message-select" defaultValue={recipient || 'teacher'}>
            <option value="teacher">Dr. Praveen (Web Development)</option>
            <option value="teacher2">Dr. Sarah (AI)</option>
            <option value="admin">Admin</option>
          </select>
        </div>

        <div className="form-group">
          <label>Subject</label>
          <input type="text" placeholder="Enter subject" className="message-input" />
        </div>

        <div className="form-group">
          <label>Message</label>
          <textarea 
            placeholder="Type your message here..."
            rows="4"
            className="message-input"
          ></textarea>
        </div>

        <div className="modal-actions">
          <button className="btn-primary" onClick={() => {
            toast.dismiss(t.id);
            toast.success('✅ Message sent successfully!');
            setShowMessageModal(false);
          }}>
            Send Message
          </button>
          <button className="btn-outline" onClick={() => {
            toast.dismiss(t.id);
            setShowMessageModal(false);
          }}>
            Cancel
          </button>
        </div>
      </div>
    ), { duration: Infinity });
  };

  // Handle View Assignment Details
  const handleViewAssignment = (assignment) => {
    setSelectedAssignment(assignment);
    toast.custom((t) => (
      <div className="assignment-details-modal">
        <h3>{assignment.title}</h3>
        <div className="details-grid">
          <div className="detail-item">
            <span className="label">Course:</span>
            <span className="value">{assignment.course}</span>
          </div>
          <div className="detail-item">
            <span className="label">Due Date:</span>
            <span className="value due">{assignment.dueDate}</span>
          </div>
          <div className="detail-item">
            <span className="label">Status:</span>
            <span className={`value status-${assignment.status}`}>
              {assignment.status}
            </span>
          </div>
          <div className="detail-item">
            <span className="label">Total Marks:</span>
            <span className="value">{assignment.totalMarks}</span>
          </div>
          {assignment.marks && (
            <div className="detail-item">
              <span className="label">Marks Obtained:</span>
              <span className="value marks">{assignment.marks}</span>
            </div>
          )}
        </div>

        <div className="description">
          <h4>Description</h4>
          <p>{assignment.description}</p>
        </div>

        {assignment.feedback && (
          <div className="feedback">
            <h4>Feedback</h4>
            <p>{assignment.feedback}</p>
          </div>
        )}

        <div className="modal-actions">
          {assignment.status === 'pending' && (
            <button className="btn-primary" onClick={() => {
              toast.dismiss(t.id);
              handleSubmitAssignment(assignment);
            }}>
              Submit Assignment
            </button>
          )}
          <button className="btn-outline" onClick={() => {
            toast.dismiss(t.id);
            setSelectedAssignment(null);
          }}>
            Close
          </button>
        </div>
      </div>
    ), { duration: Infinity });
  };

  // Handle View Course Materials
  const handleViewMaterials = (course) => {
    toast.custom((t) => (
      <div className="course-materials-modal">
        <h3>{course.name} - Materials</h3>
        
        <div className="materials-list">
          <h4>Course Materials</h4>
          {course.materials.map((material, index) => (
            <div key={index} className="material-item">
              <span className="material-symbols-outlined">description</span>
              <span>{material}</span>
              <button className="download-btn">
                <span className="material-symbols-outlined">download</span>
              </button>
            </div>
          ))}
        </div>

        <div className="completed-list">
          <h4>Completed Topics</h4>
          {course.completed.map((topic, index) => (
            <div key={index} className="completed-item">
              <span className="material-symbols-outlined">check_circle</span>
              <span>{topic}</span>
            </div>
          ))}
        </div>

        <div className="modal-actions">
          <button className="btn-outline" onClick={() => toast.dismiss(t.id)}>
            Close
          </button>
        </div>
      </div>
    ), { duration: Infinity });
  };

  // Handle Join Class
  const handleJoinClass = (course) => {
    toast.success(`🔗 Joining ${course.name} class...`, {
      duration: 2000
    });
    // In real app, this would open Zoom/Google Meet link
    setTimeout(() => {
      window.open('https://meet.google.com', '_blank');
    }, 2000);
  };

  // Handle Mark Attendance (Manual)
  const handleMarkAttendance = () => {
    toast.custom((t) => (
      <div className="attendance-modal">
        <h3>Mark Attendance</h3>
        <p>Select course to mark attendance:</p>
        
        {courses.map(course => (
          <div key={course.id} className="attendance-course">
            <span>{course.name}</span>
            <button 
              className="btn-small btn-primary"
              onClick={() => {
                toast.dismiss(t.id);
                const newAttendance = {
                  date: new Date().toISOString().split('T')[0],
                  status: 'present',
                  course: course.name
                };
                setAttendance([newAttendance, ...attendance]);
                toast.success(`✅ Attendance marked for ${course.name}`);
              }}
            >
              Mark Present
            </button>
          </div>
        ))}

        <button className="btn-outline" onClick={() => toast.dismiss(t.id)}>
          Cancel
        </button>
      </div>
    ), { duration: Infinity });
  };

  const attendancePercentage = attendance.length > 0 
    ? ((attendance.filter(a => a.status === 'present').length / attendance.length) * 100).toFixed(1)
    : 0;

  if (loading) {
    return (
      <>
        <Header />
        <div className="portal-loading">
          <div className="spinner"></div>
          <p>Loading your dashboard...</p>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />
      <main className="student-portal">
        <div className="portal-header">
          <div className="welcome-section">
            <h1>Welcome back, {currentUser?.name || 'Student'}! 👋</h1>
            <p className="last-login">Last login: {new Date().toLocaleDateString()}</p>
          </div>
          <div className="header-actions">
            <button className="btn btn-primary" onClick={handleQRScan}>
              <span className="material-symbols-outlined">qr_code_scanner</span>
              Scan QR
            </button>
            <button className="btn btn-outline" onClick={handleMarkAttendance}>
              <span className="material-symbols-outlined">edit_calendar</span>
              Manual Attendance
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon blue">
              <span className="material-symbols-outlined">menu_book</span>
            </div>
            <div className="stat-details">
              <h3>Enrolled Courses</h3>
              <p className="stat-value">{courses.length}</p>
              <p className="stat-label">Active this semester</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon green">
              <span className="material-symbols-outlined">check_circle</span>
            </div>
            <div className="stat-details">
              <h3>Attendance</h3>
              <p className="stat-value">{attendancePercentage}%</p>
              <p className="stat-label">Overall attendance</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon orange">
              <span className="material-symbols-outlined">assignment</span>
            </div>
            <div className="stat-details">
              <h3>Assignments</h3>
              <p className="stat-value">{assignments.filter(a => a.status === 'pending').length}</p>
              <p className="stat-label">Pending submissions</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon purple">
              <span className="material-symbols-outlined">workspace_premium</span>
            </div>
            <div className="stat-details">
              <h3>Certificates</h3>
              <p className="stat-value">2</p>
              <p className="stat-label">Earned certificates</p>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="portal-tabs">
          <button 
            className={`tab-btn ${activeTab === 'dashboard' ? 'active' : ''}`} 
            onClick={() => setActiveTab('dashboard')}
          >
            Dashboard
          </button>
          <button 
            className={`tab-btn ${activeTab === 'courses' ? 'active' : ''}`} 
            onClick={() => setActiveTab('courses')}
          >
            My Courses
          </button>
          <button 
            className={`tab-btn ${activeTab === 'attendance' ? 'active' : ''}`} 
            onClick={() => setActiveTab('attendance')}
          >
            Attendance
          </button>
          <button 
            className={`tab-btn ${activeTab === 'assignments' ? 'active' : ''}`} 
            onClick={() => setActiveTab('assignments')}
          >
            Assignments
          </button>
          <button 
            className={`tab-btn ${activeTab === 'messages' ? 'active' : ''}`} 
            onClick={() => setActiveTab('messages')}
          >
            Messages
            {messages.filter(m => !m.read).length > 0 && (
              <span className="badge">{messages.filter(m => !m.read).length}</span>
            )}
          </button>
        </div>

        {/* Tab Content */}
        <div className="tab-content">
          {activeTab === 'dashboard' && (
            <div className="dashboard-content">
              {/* Left Column */}
              <div className="dashboard-left">
                {/* Course Progress */}
                <div className="section-card">
                  <h2>
                    <span className="material-symbols-outlined">trending_up</span>
                    Course Progress
                  </h2>
                  {courses.map(course => (
                    <div key={course.id} className="progress-item">
                      <div className="progress-header">
                        <span className="course-name">{course.name}</span>
                        <span className="course-teacher">{course.teacher}</span>
                      </div>
                      <div className="progress-bar-container">
                        <div className="progress-bar" style={{ width: `${course.progress}%` }}></div>
                        <span className="progress-percentage">{course.progress}%</span>
                      </div>
                      <p className="next-class">
                        <span className="material-symbols-outlined">event</span>
                        Next class: {course.nextClass}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Upcoming Deadlines */}
                <div className="section-card">
                  <h2>
                    <span className="material-symbols-outlined">event_upcoming</span>
                    Upcoming Deadlines
                  </h2>
                  {assignments.filter(a => a.status === 'pending').map(assignment => (
                    <div key={assignment.id} className="deadline-item">
                      <div className="deadline-info">
                        <h4>{assignment.title}</h4>
                        <p>{assignment.course}</p>
                      </div>
                      <div className="deadline-date">
                        <span className="material-symbols-outlined">event</span>
                        Due: {assignment.dueDate}
                      </div>
                      <button 
                        className="btn-small btn-primary"
                        onClick={() => handleSubmitAssignment(assignment)}
                      >
                        Submit
                      </button>
                    </div>
                  ))}
                  {assignments.filter(a => a.status === 'pending').length === 0 && (
                    <p className="no-data">No pending assignments! 🎉</p>
                  )}
                </div>
              </div>

              {/* Right Column */}
              <div className="dashboard-right">
                {/* Recent Activity */}
                <div className="section-card">
                  <h2>
                    <span className="material-symbols-outlined">history</span>
                    Recent Activity
                  </h2>
                  <div className="activity-list">
                    <div className="activity-item">
                      <span className="material-symbols-outlined green">check_circle</span>
                      <div>
                        <p>Assignment graded: React Components - 92%</p>
                        <small>2 hours ago</small>
                      </div>
                    </div>
                    <div className="activity-item">
                      <span className="material-symbols-outlined blue">schedule</span>
                      <div>
                        <p>Attendance marked for Web Development</p>
                        <small>Yesterday</small>
                      </div>
                    </div>
                    <div className="activity-item">
                      <span className="material-symbols-outlined orange">assignment</span>
                      <div>
                        <p>New assignment: Python Basics</p>
                        <small>2 days ago</small>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="section-card">
                  <h2>
                    <span className="material-symbols-outlined">bolt</span>
                    Quick Actions
                  </h2>
                  <div className="quick-actions">
                    <button className="quick-action-btn" onClick={handleQRScan}>
                      <span className="material-symbols-outlined">qr_code_scanner</span>
                      <span>Scan QR</span>
                    </button>
                    <button className="quick-action-btn" onClick={() => handleSendMessage()}>
                      <span className="material-symbols-outlined">message</span>
                      <span>Message</span>
                    </button>
                    <button className="quick-action-btn" onClick={() => setActiveTab('assignments')}>
                      <span className="material-symbols-outlined">assignment</span>
                      <span>Assignments</span>
                    </button>
                    <button className="quick-action-btn" onClick={() => setActiveTab('courses')}>
                      <span className="material-symbols-outlined">menu_book</span>
                      <span>Courses</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'courses' && (
            <div className="courses-content">
              {courses.map(course => (
                <div key={course.id} className="course-card">
                  <div className="course-header">
                    <h3>{course.name}</h3>
                    <span className="teacher-badge">{course.teacher}</span>
                  </div>
                  
                  <div className="course-progress">
                    <div className="progress-header">
                      <span>Progress</span>
                      <span>{course.progress}%</span>
                    </div>
                    <div className="progress-bar-container">
                      <div className="progress-bar" style={{ width: `${course.progress}%` }}></div>
                    </div>
                  </div>

                  <div className="course-info">
                    <p>
                      <span className="material-symbols-outlined">event</span>
                      Next Class: {course.nextClass}
                    </p>
                  </div>

                  <div className="course-actions">
                    <button 
                      className="btn-outline"
                      onClick={() => handleViewMaterials(course)}
                    >
                      <span className="material-symbols-outlined">folder</span>
                      Materials
                    </button>
                    <button 
                      className="btn-outline"
                      onClick={() => handleJoinClass(course)}
                    >
                      <span className="material-symbols-outlined">videocam</span>
                      Join Class
                    </button>
                    <button 
                      className="btn-outline"
                      onClick={() => handleSendMessage(course.teacher)}
                    >
                      <span className="material-symbols-outlined">chat</span>
                      Message
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'attendance' && (
            <div className="attendance-content">
              <div className="attendance-summary">
                <h2>Attendance Summary</h2>
                <div className="summary-cards">
                  <div className="summary-card present">
                    <span className="count">{attendance.filter(a => a.status === 'present').length}</span>
                    <span>Present</span>
                  </div>
                  <div className="summary-card late">
                    <span className="count">{attendance.filter(a => a.status === 'late').length}</span>
                    <span>Late</span>
                  </div>
                  <div className="summary-card absent">
                    <span className="count">{attendance.filter(a => a.status === 'absent').length}</span>
                    <span>Absent</span>
                  </div>
                </div>
              </div>

              <div className="attendance-actions">
                <button className="btn-primary" onClick={handleQRScan}>
                  <span className="material-symbols-outlined">qr_code_scanner</span>
                  Mark via QR
                </button>
                <button className="btn-outline" onClick={handleMarkAttendance}>
                  <span className="material-symbols-outlined">edit</span>
                  Manual Entry
                </button>
              </div>

              <table className="attendance-table">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Course</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {attendance.map((record, index) => (
                    <tr key={index}>
                      <td>{record.date}</td>
                      <td>{record.course}</td>
                      <td>
                        <span className={`status-badge ${record.status}`}>
                          {record.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 'assignments' && (
            <div className="assignments-content">
              {assignments.map(assignment => (
                <div key={assignment.id} className="assignment-card">
                  <div className="assignment-header">
                    <h3>{assignment.title}</h3>
                    <span className={`status ${assignment.status}`}>{assignment.status}</span>
                  </div>
                  <p className="assignment-course">{assignment.course}</p>
                  <p className="assignment-description">{assignment.description}</p>
                  
                  <div className="assignment-meta">
                    <span className="due-date">
                      <span className="material-symbols-outlined">event</span>
                      Due: {assignment.dueDate}
                    </span>
                    {assignment.marks && (
                      <span className="marks">Marks: {assignment.marks}/{assignment.totalMarks}</span>
                    )}
                  </div>

                  <div className="assignment-actions">
                    <button 
                      className="btn-outline"
                      onClick={() => handleViewAssignment(assignment)}
                    >
                      View Details
                    </button>
                    {assignment.status === 'pending' && (
                      <button 
                        className="btn-primary"
                        onClick={() => handleSubmitAssignment(assignment)}
                      >
                        Submit
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'messages' && (
            <div className="messages-content">
              <div className="message-header">
                <h2>Messages</h2>
                <button className="btn-primary" onClick={() => handleSendMessage()}>
                  <span className="material-symbols-outlined">add</span>
                  New Message
                </button>
              </div>

              {messages.map(message => (
                <div 
                  key={message.id} 
                  className={`message-item ${!message.read ? 'unread' : ''}`}
                  onClick={() => {
                    setMessages(messages.map(m => 
                      m.id === message.id ? {...m, read: true} : m
                    ));
                    toast.custom((t) => (
                      <div className="message-view-modal">
                        <h3>From: {message.from}</h3>
                        <p className="message-date">{message.date}</p>
                        <div className="message-body">
                          {message.message}
                        </div>
                        <div className="modal-actions">
                          <button 
                            className="btn-primary"
                            onClick={() => {
                              toast.dismiss(t.id);
                              handleSendMessage(message.from);
                            }}
                          >
                            Reply
                          </button>
                          <button className="btn-outline" onClick={() => toast.dismiss(t.id)}>
                            Close
                          </button>
                        </div>
                      </div>
                    ), { duration: Infinity });
                  }}
                >
                  <div className="message-avatar">
                    <span className="material-symbols-outlined">
                      {message.type === 'teacher' ? 'school' : 'admin_panel_settings'}
                    </span>
                  </div>
                  <div className="message-content">
                    <div className="message-header-row">
                      <h4>{message.from}</h4>
                      <span className="message-date">{message.date}</span>
                    </div>
                    <p>{message.message}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
};

export default StudentPortalPage;