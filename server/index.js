const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { body, validationResult } = require('express-validator');

const app = express();
const PORT = 5000;
const JWT_SECRET = 'your-secret-key-change-this';

// Middleware
app.use(cors());
app.use(express.json());

// In-memory database (replace with real database)
let users = [];
let students = [];
let teachers = [];
let attendance = [];
let assignments = [];
let fees = [];

// ========== AUTH APIs ==========

// Register
app.post('/api/auth/register',
  body('email').isEmail(),
  body('password').isLength({ min: 6 }),
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const { name, email, password, role = 'student' } = req.body;
      
      // Check if user exists
      if (users.find(u => u.email === email)) {
        return res.status(400).json({ error: 'User already exists' });
      }

      // Hash password
      const hashedPassword = await bcrypt.hash(password, 10);
      
      // Create user
      const user = {
        id: users.length + 1,
        name,
        email,
        password: hashedPassword,
        role,
        createdAt: new Date().toISOString()
      };
      
      users.push(user);
      
      // Create token
      const token = jwt.sign({ id: user.id, role: user.role }, JWT_SECRET);
      
      res.status(201).json({
        message: 'User created successfully',
        token,
        user: { id: user.id, name: user.name, email: user.email, role: user.role }
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
});

// Login
app.post('/api/auth/login',
  body('email').isEmail(),
  body('password').notEmpty(),
  async (req, res) => {
    try {
      const { email, password } = req.body;
      
      // Find user
      const user = users.find(u => u.email === email);
      if (!user) {
        return res.status(401).json({ error: 'Invalid credentials' });
      }

      // Check password
      const validPassword = await bcrypt.compare(password, user.password);
      if (!validPassword) {
        return res.status(401).json({ error: 'Invalid credentials' });
      }

      // Create token
      const token = jwt.sign({ id: user.id, role: user.role }, JWT_SECRET);
      
      res.json({
        token,
        user: { id: user.id, name: user.name, email: user.email, role: user.role }
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
});

// ========== STUDENT APIs ==========

// Get student profile
app.get('/api/student/profile/:id', async (req, res) => {
  try {
    const student = students.find(s => s.id === parseInt(req.params.id));
    if (!student) {
      return res.status(404).json({ error: 'Student not found' });
    }
    res.json(student);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get student attendance
app.get('/api/student/:id/attendance', async (req, res) => {
  try {
    const studentAttendance = attendance.filter(a => a.studentId === parseInt(req.params.id));
    res.json(studentAttendance);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Mark attendance (via QR)
app.post('/api/attendance/mark', async (req, res) => {
  try {
    const { studentId, courseId, date, status = 'present' } = req.body;
    
    const newAttendance = {
      id: attendance.length + 1,
      studentId,
      courseId,
      date: date || new Date().toISOString().split('T')[0],
      status
    };
    
    attendance.push(newAttendance);
    res.status(201).json(newAttendance);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get student assignments
app.get('/api/student/:id/assignments', async (req, res) => {
  try {
    const studentAssignments = assignments.filter(a => a.studentId === parseInt(req.params.id));
    res.json(studentAssignments);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Submit assignment
app.post('/api/assignments/submit', async (req, res) => {
  try {
    const { assignmentId, studentId, submission } = req.body;
    
    const assignment = assignments.find(a => a.id === assignmentId);
    if (assignment) {
      assignment.submitted = true;
      assignment.submissionDate = new Date().toISOString();
      assignment.submission = submission;
    }
    
    res.json({ success: true, message: 'Assignment submitted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ========== TEACHER APIs ==========

// Get teacher's students
app.get('/api/teacher/:id/students', async (req, res) => {
  try {
    const teacher = teachers.find(t => t.id === parseInt(req.params.id));
    if (!teacher) {
      return res.status(404).json({ error: 'Teacher not found' });
    }
    
    const teacherStudents = students.filter(s => s.teacherId === teacher.id);
    res.json(teacherStudents);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create assignment
app.post('/api/assignments/create', async (req, res) => {
  try {
    const { teacherId, courseId, title, description, dueDate, totalMarks } = req.body;
    
    const newAssignment = {
      id: assignments.length + 1,
      teacherId,
      courseId,
      title,
      description,
      dueDate,
      totalMarks,
      createdAt: new Date().toISOString()
    };
    
    assignments.push(newAssignment);
    res.status(201).json(newAssignment);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Grade assignment
app.put('/api/assignments/:id/grade', async (req, res) => {
  try {
    const { marks, feedback } = req.body;
    const assignment = assignments.find(a => a.id === parseInt(req.params.id));
    
    if (assignment) {
      assignment.marks = marks;
      assignment.feedback = feedback;
      assignment.graded = true;
      assignment.gradedDate = new Date().toISOString();
    }
    
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get attendance report
app.get('/api/reports/attendance/:courseId', async (req, res) => {
  try {
    const courseAttendance = attendance.filter(a => a.courseId === parseInt(req.params.courseId));
    
    // Calculate statistics
    const total = courseAttendance.length;
    const present = courseAttendance.filter(a => a.status === 'present').length;
    const late = courseAttendance.filter(a => a.status === 'late').length;
    const absent = courseAttendance.filter(a => a.status === 'absent').length;
    
    res.json({
      total,
      present,
      late,
      absent,
      percentage: total ? ((present / total) * 100).toFixed(1) : 0
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ========== ADMIN APIs ==========

// Get all students
app.get('/api/admin/students', async (req, res) => {
  try {
    res.json(students);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get all teachers
app.get('/api/admin/teachers', async (req, res) => {
  try {
    res.json(teachers);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create teacher
app.post('/api/admin/teachers', async (req, res) => {
  try {
    const { name, email, department } = req.body;
    
    // Generate unique code and PIN
    const joinCode = `TCH-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;
    const pin = Math.floor(100000 + Math.random() * 900000);
    
    const newTeacher = {
      id: teachers.length + 1,
      name,
      email,
      department,
      joinCode,
      pin,
      status: 'pending',
      createdAt: new Date().toISOString()
    };
    
    teachers.push(newTeacher);
    res.status(201).json({ ...newTeacher, pin, joinCode });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Activate/deactivate teacher
app.put('/api/admin/teachers/:id/toggle', async (req, res) => {
  try {
    const teacher = teachers.find(t => t.id === parseInt(req.params.id));
    if (teacher) {
      teacher.status = teacher.status === 'active' ? 'inactive' : 'active';
    }
    res.json({ success: true, status: teacher.status });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get fee reports
app.get('/api/admin/fees', async (req, res) => {
  try {
    const totalFees = fees.reduce((sum, f) => sum + f.amount, 0);
    const paidFees = fees.filter(f => f.status === 'paid').reduce((sum, f) => sum + f.amount, 0);
    const pendingFees = fees.filter(f => f.status === 'pending').reduce((sum, f) => sum + f.amount, 0);
    
    res.json({
      total: totalFees,
      paid: paidFees,
      pending: pendingFees,
      count: fees.length
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Mark fee as paid
app.put('/api/admin/fees/:id/pay', async (req, res) => {
  try {
    const fee = fees.find(f => f.id === parseInt(req.params.id));
    if (fee) {
      fee.status = 'paid';
      fee.paidDate = new Date().toISOString();
      fee.paymentMethod = req.body.paymentMethod || 'cash';
    }
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Generate reports
app.get('/api/admin/reports/:type', async (req, res) => {
  try {
    const { type } = req.params;
    const { startDate, endDate } = req.query;
    
    let report = {};
    
    switch(type) {
      case 'attendance':
        report = {
          totalClasses: attendance.length,
          averageAttendance: '85%',
          byCourse: {}
        };
        break;
        
      case 'revenue':
        report = {
          total: 450000,
          monthly: 185000,
          byCourse: {
            'Web Development': 150000,
            'AI': 180000,
            'Freelancing': 120000
          }
        };
        break;
        
      case 'performance':
        report = {
          averageMarks: 78,
          topStudents: students.slice(0, 3),
          passRate: '92%'
        };
        break;
    }
    
    res.json(report);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`API available at http://localhost:${PORT}/api`);
});