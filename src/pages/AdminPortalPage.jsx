import React, { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import AdminSidebar from '../components/Admin/AdminSidebar';
import AdminHeader from '../components/Admin/AdminHeader';
import '../styles/admin-portal.css';

const AdminPortalPage = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [teachers, setTeachers] = useState([]);
  const [students, setStudents] = useState([]);
  const [courses, setCourses] = useState([]);
  const [fees, setFees] = useState([]);
  const [joinCodes, setJoinCodes] = useState([]);
  const [selectedTeacher, setSelectedTeacher] = useState(null);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [loading, setLoading] = useState(true);

  // Load data
  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setTeachers([
        { 
          id: 1, 
          name: 'Dr. Praveen Kumar', 
          email: 'praveen@smcc.edu', 
          phone: '+91 98765 43210',
          department: 'Web Development', 
          joinDate: '2020-01-15', 
          status: 'active', 
          students: 45,
          rating: 4.8,
          courses: ['Web Development', 'React.js']
        },
        { 
          id: 2, 
          name: 'Dr. Sarah Chen', 
          email: 'sarah@smcc.edu', 
          phone: '+91 98765 43211',
          department: 'Artificial Intelligence', 
          joinDate: '2021-03-10', 
          status: 'active', 
          students: 32,
          rating: 4.9,
          courses: ['AI', 'Machine Learning']
        },
        { 
          id: 3, 
          name: 'Prof. James Wilson', 
          email: 'james@smcc.edu', 
          phone: '+91 98765 43212',
          department: 'Freelancing', 
          joinDate: '2022-06-20', 
          status: 'inactive', 
          students: 28,
          rating: 4.7,
          courses: ['Freelancing', 'Digital Marketing']
        },
      ]);

      setStudents([
        { 
          id: 1, 
          name: 'Rahul Verma', 
          email: 'rahul@smcc.edu', 
          phone: '+91 98765 43213',
          course: 'Web Development', 
          batch: 'Morning',
          teacher: 'Dr. Praveen Kumar',
          fees: 'paid', 
          attendance: 92,
          enrollmentDate: '2024-01-15',
          lastActive: '2024-03-08'
        },
        { 
          id: 2, 
          name: 'Priya Sharma', 
          email: 'priya@smcc.edu', 
          phone: '+91 98765 43214',
          course: 'Artificial Intelligence', 
          batch: 'Evening',
          teacher: 'Dr. Sarah Chen',
          fees: 'pending', 
          attendance: 88,
          enrollmentDate: '2024-02-01',
          lastActive: '2024-03-07'
        },
        { 
          id: 3, 
          name: 'Arjun Das', 
          email: 'arjun@smcc.edu', 
          phone: '+91 98765 43215',
          course: 'Freelancing', 
          batch: 'Weekend',
          teacher: 'Prof. James Wilson',
          fees: 'paid', 
          attendance: 75,
          enrollmentDate: '2024-01-20',
          lastActive: '2024-03-06'
        },
      ]);

      setCourses([
        { 
          id: 1, 
          name: 'Web Development', 
          teacher: 'Dr. Praveen', 
          students: 45, 
          revenue: 450000,
          duration: '6 months',
          status: 'active'
        },
        { 
          id: 2, 
          name: 'Artificial Intelligence', 
          teacher: 'Dr. Sarah', 
          students: 32, 
          revenue: 320000,
          duration: '6 months',
          status: 'active'
        },
        { 
          id: 3, 
          name: 'Freelancing Mastery', 
          teacher: 'Prof. James', 
          students: 28, 
          revenue: 280000,
          duration: '4 months',
          status: 'active'
        },
      ]);

      setFees([
        { 
          id: 1, 
          student: 'Priya Sharma', 
          amount: 15000, 
          dueDate: '2024-03-15', 
          status: 'pending',
          course: 'Artificial Intelligence',
          paymentMethod: null
        },
        { 
          id: 2, 
          student: 'Rahul Verma', 
          amount: 15000, 
          dueDate: '2024-03-10', 
          status: 'paid',
          course: 'Web Development',
          paymentMethod: 'Credit Card',
          paidOn: '2024-03-05'
        },
      ]);

      setLoading(false);
    }, 1000);
  };

  // Generate unique join code for teacher
  const generateTeacherCode = (teacherName, email) => {
    const prefix = teacherName.split(' ').map(n => n[0]).join('').toUpperCase();
    const random = Math.floor(1000 + Math.random() * 9000);
    const code = `TCH-${prefix}${random}`;
    
    const pin = Math.floor(100000 + Math.random() * 900000);
    
    const newCode = {
      id: Date.now(),
      teacherName,
      email,
      code,
      pin,
      generatedAt: new Date().toLocaleString(),
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toLocaleDateString(), // 7 days expiry
      used: false
    };
    
    setJoinCodes([newCode, ...joinCodes]);
    
    // Show success toast
    toast.success(
      <div>
        <strong>Teacher Code Generated!</strong>
        <div style={{ marginTop: '0.5rem', fontSize: '0.9rem' }}>
          <div>Code: <strong>{code}</strong></div>
          <div>PIN: <strong>{pin}</strong></div>
        </div>
      </div>,
      { duration: 5000 }
    );

    // Send email simulation
    setTimeout(() => {
      toast.success(`Invitation email sent to ${email}`);
    }, 1000);
  };

  // Send code via SMS/Email
  const sendCode = (code) => {
    toast.success(
      <div>
        <strong>Code Sent!</strong>
        <p style={{ fontSize: '0.85rem', marginTop: '0.25rem' }}>
          Join code sent to {code.email}
        </p>
      </div>
    );
  };

  // Activate/Deactivate teacher
  const toggleTeacherStatus = (teacherId) => {
    setTeachers(teachers.map(t => 
      t.id === teacherId ? {...t, status: t.status === 'active' ? 'inactive' : 'active'} : t
    ));
    const teacher = teachers.find(t => t.id === teacherId);
    toast.success(
      <div>
        <strong>Status Updated</strong>
        <p style={{ fontSize: '0.85rem', marginTop: '0.25rem' }}>
          {teacher?.name} is now {teacher?.status === 'active' ? 'inactive' : 'active'}
        </p>
      </div>
    );
  };

  // Mark fee as paid
  const markFeePaid = (feeId) => {
    setFees(fees.map(f => 
      f.id === feeId ? {...f, status: 'paid', paidOn: new Date().toLocaleDateString(), paymentMethod: 'Cash'} : f
    ));
    toast.success('Fee marked as paid successfully!', {
      icon: '💰'
    });
  };

  // Add new course
  const addNewCourse = () => {
    // In a real app, this would open a modal
    toast.custom((t) => (
      <div className="toast-modal">
        <h3>Add New Course</h3>
        <input type="text" placeholder="Course Name" className="toast-input" />
        <input type="text" placeholder="Duration" className="toast-input" />
        <input type="number" placeholder="Fee" className="toast-input" />
        <select className="toast-input">
          <option>Select Teacher</option>
          {teachers.map(t => <option key={t.id}>{t.name}</option>)}
        </select>
        <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem' }}>
          <button className="btn-primary" onClick={() => {
            toast.dismiss(t.id);
            toast.success('Course added successfully!');
          }}>Save</button>
          <button className="btn-outline" onClick={() => toast.dismiss(t.id)}>Cancel</button>
        </div>
      </div>
    ), { duration: Infinity });
  };

  // Edit teacher
  const editTeacher = (teacher) => {
    toast.custom((t) => (
      <div className="toast-modal">
        <h3>Edit Teacher</h3>
        <input type="text" defaultValue={teacher.name} placeholder="Name" className="toast-input" />
        <input type="email" defaultValue={teacher.email} placeholder="Email" className="toast-input" />
        <input type="tel" defaultValue={teacher.phone} placeholder="Phone" className="toast-input" />
        <select defaultValue={teacher.department} className="toast-input">
          <option>Web Development</option>
          <option>Artificial Intelligence</option>
          <option>Freelancing</option>
        </select>
        <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem' }}>
          <button className="btn-primary" onClick={() => {
            toast.dismiss(t.id);
            toast.success('Teacher updated successfully!');
          }}>Update</button>
          <button className="btn-outline" onClick={() => toast.dismiss(t.id)}>Cancel</button>
        </div>
      </div>
    ), { duration: Infinity });
  };

  // Filter students
  const filteredStudents = students.filter(student => {
    const matchesSearch = student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         student.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'all' || student.fees === filterStatus;
    return matchesSearch && matchesFilter;
  });

  // Stats
  const stats = {
    totalTeachers: teachers.length,
    activeTeachers: teachers.filter(t => t.status === 'active').length,
    totalStudents: students.length,
    totalCourses: courses.length,
    pendingFees: fees.filter(f => f.status === 'pending').length,
    totalRevenue: courses.reduce((acc, c) => acc + c.revenue, 0),
    monthlyRevenue: 185000
  };

  if (loading) {
    return (
      <div className="admin-portal loading">
        <div className="spinner"></div>
        <p>Loading dashboard...</p>
      </div>
    );
  }

  return (
    <div className="admin-portal">
      <AdminSidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <div className="admin-main">
        <AdminHeader 
          admin={{ name: 'Admin', role: 'System Administrator' }}
          onSearch={setSearchTerm}
        />

        <div className="admin-content">
          {/* Dashboard Tab */}
          {activeTab === 'dashboard' && (
            <>
              {/* Stats Cards */}
              <div className="stats-grid">
                <div className="stat-card primary">
                  <div className="stat-icon">
                    <span className="material-symbols-outlined">school</span>
                  </div>
                  <div className="stat-info">
                    <h3>Total Teachers</h3>
                    <div className="stat-number">{stats.totalTeachers}</div>
                    <div className="stat-trend">
                      <span className="badge success">{stats.activeTeachers} active</span>
                    </div>
                  </div>
                </div>

                <div className="stat-card success">
                  <div className="stat-icon">
                    <span className="material-symbols-outlined">groups</span>
                  </div>
                  <div className="stat-info">
                    <h3>Total Students</h3>
                    <div className="stat-number">{stats.totalStudents}</div>
                    <div className="stat-trend">
                      <span className="trend up">+12%</span> this month
                    </div>
                  </div>
                </div>

                <div className="stat-card warning">
                  <div className="stat-icon">
                    <span className="material-symbols-outlined">payments</span>
                  </div>
                  <div className="stat-info">
                    <h3>Pending Fees</h3>
                    <div className="stat-number">₹{stats.pendingFees * 15000}</div>
                    <div className="stat-trend">
                      <span className="badge warning">{stats.pendingFees} students</span>
                    </div>
                  </div>
                </div>

                <div className="stat-card info">
                  <div className="stat-icon">
                    <span className="material-symbols-outlined">account_balance</span>
                  </div>
                  <div className="stat-info">
                    <h3>Total Revenue</h3>
                    <div className="stat-number">₹{stats.totalRevenue}</div>
                    <div className="stat-trend">
                      <span className="trend up">+8%</span> vs last month
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="quick-actions-section">
                <h2>Quick Actions</h2>
                <div className="action-grid">
                  <div className="action-card" onClick={() => setActiveTab('teachers')}>
                    <span className="material-symbols-outlined">person_add</span>
                    <h3>Add Teacher</h3>
                    <p>Generate join code for new teacher</p>
                  </div>
                  <div className="action-card" onClick={() => setActiveTab('students')}>
                    <span className="material-symbols-outlined">person_add</span>
                    <h3>Add Student</h3>
                    <p>Enroll new student in courses</p>
                  </div>
                  <div className="action-card" onClick={addNewCourse}>
                    <span className="material-symbols-outlined">add_circle</span>
                    <h3>New Course</h3>
                    <p>Create and launch new course</p>
                  </div>
                  <div className="action-card" onClick={() => setActiveTab('reports')}>
                    <span className="material-symbols-outlined">assessment</span>
                    <h3>Reports</h3>
                    <p>Generate system analytics</p>
                  </div>
                </div>
              </div>

              {/* Recent Activities */}
              <div className="recent-activities">
                <h2>Recent Activities</h2>
                <div className="activity-timeline">
                  <div className="timeline-item">
                    <span className="time">10 min ago</span>
                    <span className="desc">New teacher joined: Dr. Sarah Chen</span>
                    <span className="badge success">Completed</span>
                  </div>
                  <div className="timeline-item">
                    <span className="time">1 hour ago</span>
                    <span className="desc">Fee payment received: ₹15,000 from Rahul Verma</span>
                    <span className="badge success">Paid</span>
                  </div>
                  <div className="timeline-item">
                    <span className="time">3 hours ago</span>
                    <span className="desc">New course added: Advanced AI</span>
                    <span className="badge primary">Active</span>
                  </div>
                  <div className="timeline-item">
                    <span className="time">5 hours ago</span>
                    <span className="desc">Attendance marked for 45 students</span>
                    <span className="badge info">Updated</span>
                  </div>
                </div>
              </div>
            </>
          )}

          {/* Teachers Tab */}
          {activeTab === 'teachers' && (
            <div className="teachers-section">
              <div className="section-header">
                <div>
                  <h2>Teacher Management</h2>
                  <p className="section-subtitle">Manage teachers, generate join codes, and track performance</p>
                </div>
                <button className="btn-primary" onClick={() => {
                  const name = prompt('Enter teacher name:');
                  const email = prompt('Enter teacher email:');
                  if (name && email) generateTeacherCode(name, email);
                }}>
                  <span className="material-symbols-outlined">add</span>
                  Generate Join Code
                </button>
              </div>

              {/* Join Codes Table */}
              {joinCodes.length > 0 && (
                <div className="join-codes-section">
                  <h3>Recent Join Codes</h3>
                  <div className="codes-grid">
                    {joinCodes.map(code => (
                      <div key={code.id} className="code-card">
                        <div className="code-header">
                          <span className="teacher-name">{code.teacherName}</span>
                          <span className={`status-badge ${code.used ? 'used' : 'active'}`}>
                            {code.used ? 'Used' : 'Active'}
                          </span>
                        </div>
                        <div className="code-details">
                          <div className="code-row">
                            <span>Code:</span>
                            <strong className="highlight">{code.code}</strong>
                          </div>
                          <div className="code-row">
                            <span>PIN:</span>
                            <strong className="highlight">{code.pin}</strong>
                          </div>
                          <div className="code-row">
                            <span>Expires:</span>
                            <span>{code.expiresAt}</span>
                          </div>
                        </div>
                        <div className="code-actions">
                          <button className="icon-btn" onClick={() => sendCode(code)}>
                            <span className="material-symbols-outlined">send</span>
                          </button>
                          <button className="icon-btn" onClick={() => {
                            navigator.clipboard.writeText(`Code: ${code.code}\nPIN: ${code.pin}`);
                            toast.success('Copied to clipboard!');
                          }}>
                            <span className="material-symbols-outlined">content_copy</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Teachers List */}
              <h3>Current Teachers</h3>
              <div className="teachers-grid">
                {teachers.map(teacher => (
                  <div key={teacher.id} className="teacher-card">
                    <div className="teacher-card-header">
                      <div className="teacher-avatar">
                        <span className="material-symbols-outlined">account_circle</span>
                      </div>
                      <div className="teacher-info">
                        <h4>{teacher.name}</h4>
                        <p>{teacher.email}</p>
                      </div>
                      <span className={`status-badge ${teacher.status}`}>
                        {teacher.status}
                      </span>
                    </div>
                    
                    <div className="teacher-details">
                      <div className="detail-row">
                        <span>Department:</span>
                        <strong>{teacher.department}</strong>
                      </div>
                      <div className="detail-row">
                        <span>Students:</span>
                        <strong>{teacher.students}</strong>
                      </div>
                      <div className="detail-row">
                        <span>Rating:</span>
                        <div className="rating">
                          <span className="stars">{'★'.repeat(Math.floor(teacher.rating))}</span>
                          <span>{teacher.rating}</span>
                        </div>
                      </div>
                      <div className="detail-row">
                        <span>Joined:</span>
                        <span>{teacher.joinDate}</span>
                      </div>
                    </div>

                    <div className="teacher-courses">
                      {teacher.courses.map((course, i) => (
                        <span key={i} className="course-tag">{course}</span>
                      ))}
                    </div>

                    <div className="teacher-actions">
                      <button className="btn-outline" onClick={() => editTeacher(teacher)}>
                        <span className="material-symbols-outlined">edit</span>
                        Edit
                      </button>
                      <button className="btn-outline" onClick={() => toggleTeacherStatus(teacher.id)}>
                        <span className="material-symbols-outlined">
                          {teacher.status === 'active' ? 'pause_circle' : 'play_circle'}
                        </span>
                        {teacher.status === 'active' ? 'Deactivate' : 'Activate'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Students Tab */}
          {activeTab === 'students' && (
            <div className="students-section">
              <div className="section-header">
                <div>
                  <h2>Student Management</h2>
                  <p className="section-subtitle">View and manage all enrolled students</p>
                </div>
                <div className="header-actions">
                  <select 
                    className="filter-select"
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value)}
                  >
                    <option value="all">All Students</option>
                    <option value="paid">Fee Paid</option>
                    <option value="pending">Fee Pending</option>
                  </select>
                  <button className="btn-primary">
                    <span className="material-symbols-outlined">person_add</span>
                    Add Student
                  </button>
                </div>
              </div>

              <div className="students-grid">
                {filteredStudents.map(student => (
                  <div 
                    key={student.id} 
                    className="student-card"
                    onClick={() => setSelectedStudent(student)}
                  >
                    <div className="student-card-header">
                      <div className="student-avatar">
                        <span className="material-symbols-outlined">account_circle</span>
                      </div>
                      <div>
                        <h4>{student.name}</h4>
                        <p className="student-email">{student.email}</p>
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
                        <span className="material-symbols-outlined">person</span>
                        <span>{student.teacher}</span>
                      </div>
                    </div>

                    <div className="student-progress">
                      <div className="progress-item">
                        <span>Attendance</span>
                        <div className="progress-bar">
                          <div className="progress-fill" style={{ width: `${student.attendance}%` }}></div>
                        </div>
                        <span className="progress-value">{student.attendance}%</span>
                      </div>
                    </div>

                    <div className="student-footer">
                      <span className={`fee-badge ${student.fees}`}>
                        {student.fees === 'paid' ? '✅ Fee Paid' : '⏳ Fee Pending'}
                      </span>
                      <span className="last-active">Active: {student.lastActive}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Fees Tab */}
          {activeTab === 'fees' && (
            <div className="fees-section">
              <h2>Fee Management</h2>
              
              <div className="fees-summary">
                <div className="summary-card">
                  <h3>Total Collected</h3>
                  <p className="amount">₹{stats.totalRevenue}</p>
                  <p className="subtitle">This year</p>
                </div>
                <div className="summary-card">
                  <h3>Monthly Revenue</h3>
                  <p className="amount">₹{stats.monthlyRevenue}</p>
                  <p className="subtitle trend up">↑ 12% vs last month</p>
                </div>
                <div className="summary-card">
                  <h3>Pending</h3>
                  <p className="amount pending">₹{stats.pendingFees * 15000}</p>
                  <p className="subtitle">{stats.pendingFees} students</p>
                </div>
              </div>

              <div className="fees-table-container">
                <table className="fees-table">
                  <thead>
                    <tr>
                      <th>Student</th>
                      <th>Course</th>
                      <th>Amount</th>
                      <th>Due Date</th>
                      <th>Status</th>
                      <th>Payment Method</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {fees.map(fee => (
                      <tr key={fee.id}>
                        <td>
                          <div className="student-info">
                            <strong>{fee.student}</strong>
                          </div>
                        </td>
                        <td>{fee.course}</td>
                        <td>₹{fee.amount}</td>
                        <td>{fee.dueDate}</td>
                        <td>
                          <span className={`status-badge ${fee.status}`}>
                            {fee.status}
                          </span>
                        </td>
                        <td>{fee.paymentMethod || '—'}</td>
                        <td>
                          {fee.status === 'pending' && (
                            <button 
                              className="btn-small btn-success"
                              onClick={() => markFeePaid(fee.id)}
                            >
                              Mark Paid
                            </button>
                          )}
                          {fee.status === 'paid' && (
                            <span className="paid-badge">
                              Paid on {fee.paidOn}
                            </span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Settings Tab */}
          {activeTab === 'settings' && (
            <div className="settings-section">
              <h2>System Settings</h2>
              
              <div className="settings-grid">
                <div className="settings-card">
                  <h3>General Settings</h3>
                  <div className="setting-item">
                    <label>Institute Name</label>
                    <input type="text" defaultValue="SMCC - Students Milestone Coaching Center" />
                  </div>
                  <div className="setting-item">
                    <label>Contact Email</label>
                    <input type="email" defaultValue="admin@smcc.edu" />
                  </div>
                  <div className="setting-item">
                    <label>Contact Phone</label>
                    <input type="tel" defaultValue="+91 98765 43210" />
                  </div>
                  <button className="btn-primary" onClick={() => toast.success('Settings saved!')}>
                    Save Changes
                  </button>
                </div>

                <div className="settings-card">
                  <h3>Fee Configuration</h3>
                  <div className="setting-item">
                    <label>Web Development Fee</label>
                    <input type="number" defaultValue="15000" />
                  </div>
                  <div className="setting-item">
                    <label>AI Course Fee</label>
                    <input type="number" defaultValue="18000" />
                  </div>
                  <div className="setting-item">
                    <label>Freelancing Fee</label>
                    <input type="number" defaultValue="12000" />
                  </div>
                  <button className="btn-primary" onClick={() => toast.success('Fee updated!')}>
                    Update Fees
                  </button>
                </div>

                <div className="settings-card">
                  <h3>Email Templates</h3>
                  <div className="setting-item">
                    <label>Welcome Email</label>
                    <textarea rows="3">Welcome to SMCC! We're excited to have you...</textarea>
                  </div>
                  <div className="setting-item">
                    <label>Fee Reminder</label>
                    <textarea rows="3">Your fee payment is due on...</textarea>
                  </div>
                  <button className="btn-primary" onClick={() => toast.success('Templates saved!')}>
                    Save Templates
                  </button>
                </div>

                <div className="settings-card">
                  <h3>Security</h3>
                  <div className="setting-item">
                    <label>Two-Factor Authentication</label>
                    <select>
                      <option>Enabled</option>
                      <option>Disabled</option>
                    </select>
                  </div>
                  <div className="setting-item">
                    <label>Session Timeout</label>
                    <select>
                      <option>30 minutes</option>
                      <option>1 hour</option>
                      <option>2 hours</option>
                    </select>
                  </div>
                  <button className="btn-primary" onClick={() => toast.success('Security settings updated!')}>
                    Update Security
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Student Details Modal */}
      {selectedStudent && (
        <div className="modal-overlay" onClick={() => setSelectedStudent(null)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedStudent(null)}>×</button>
            <h2>Student Details</h2>
            <div className="student-details-full">
              <div className="detail-group">
                <label>Name</label>
                <p>{selectedStudent.name}</p>
              </div>
              <div className="detail-group">
                <label>Email</label>
                <p>{selectedStudent.email}</p>
              </div>
              <div className="detail-group">
                <label>Phone</label>
                <p>{selectedStudent.phone}</p>
              </div>
              <div className="detail-group">
                <label>Course</label>
                <p>{selectedStudent.course}</p>
              </div>
              <div className="detail-group">
                <label>Batch</label>
                <p>{selectedStudent.batch}</p>
              </div>
              <div className="detail-group">
                <label>Teacher</label>
                <p>{selectedStudent.teacher}</p>
              </div>
              <div className="detail-group">
                <label>Enrollment Date</label>
                <p>{selectedStudent.enrollmentDate}</p>
              </div>
              <div className="detail-group">
                <label>Attendance</label>
                <p>{selectedStudent.attendance}%</p>
              </div>
            </div>
            <div className="modal-actions">
              <button className="btn-primary" onClick={() => {
                setSelectedStudent(null);
                toast.success('Message sent to student!');
              }}>
                Send Message
              </button>
              <button className="btn-outline" onClick={() => setSelectedStudent(null)}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPortalPage;