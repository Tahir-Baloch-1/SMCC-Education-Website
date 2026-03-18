// Mock API Service - Simulates backend calls

const API_BASE = 'https://api.smcc.edu/v1';

// Simulate network delay
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Mock data
const mockData = {
  students: [
    { id: 1, name: 'Rahul Verma', email: 'rahul@smcc.edu', course: 'Web Development', attendance: 92 },
    { id: 2, name: 'Priya Sharma', email: 'priya@smcc.edu', course: 'AI', attendance: 88 },
    { id: 3, name: 'Arjun Das', email: 'arjun@smcc.edu', course: 'Freelancing', attendance: 75 },
  ],
  teachers: [
    { id: 1, name: 'Dr. Praveen Kumar', department: 'Web Development', students: 45 },
    { id: 2, name: 'Dr. Sarah Chen', department: 'AI', students: 32 },
  ],
  courses: [
    { id: 1, name: 'Web Development', duration: '6 months', fee: 15000 },
    { id: 2, name: 'Artificial Intelligence', duration: '6 months', fee: 18000 },
  ],
  attendance: [
    { id: 1, studentId: 1, date: '2024-03-10', status: 'present' },
    { id: 2, studentId: 2, date: '2024-03-10', status: 'late' },
  ]
};

// API Service
export const api = {
  // Auth APIs
  async login(credentials) {
    await delay(1000);
    if (credentials.email === 'admin@smcc.edu' && credentials.password === 'admin123') {
      return { success: true, user: { id: 1, name: 'Admin', role: 'admin' } };
    }
    if (credentials.email === 'teacher@smcc.edu' && credentials.password === 'password') {
      return { success: true, user: { id: 2, name: 'Dr. Praveen', role: 'teacher' } };
    }
    throw new Error('Invalid credentials');
  },

  async signup(userData) {
    await delay(1500);
    return { success: true, message: 'Account created successfully' };
  },

  // Student APIs
  async getStudentProfile(studentId) {
    await delay(800);
    return mockData.students.find(s => s.id === studentId);
  },

  async getStudentAttendance(studentId) {
    await delay(800);
    return mockData.attendance.filter(a => a.studentId === studentId);
  },

  async getStudentCourses(studentId) {
    await delay(800);
    return mockData.courses;
  },

  async markAttendance(data) {
    await delay(500);
    return { success: true, message: 'Attendance marked' };
  },

  // Teacher APIs
  async getTeacherStudents(teacherId) {
    await delay(1000);
    return mockData.students;
  },

  async getTeacherClasses(teacherId) {
    await delay(800);
    return mockData.courses;
  },

  async createAssignment(assignmentData) {
    await delay(1000);
    return { success: true, id: Date.now() };
  },

  async gradeAssignment(assignmentId, marks) {
    await delay(500);
    return { success: true };
  },

  // Admin APIs
  async getAllStudents() {
    await delay(1000);
    return mockData.students;
  },

  async getAllTeachers() {
    await delay(1000);
    return mockData.teachers;
  },

  async getRevenueReport() {
    await delay(1500);
    return {
      total: 450000,
      monthly: 185000,
      pending: 45000
    };
  },

  async generateTeacherCode(teacherData) {
    await delay(800);
    const code = `TCH-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;
    const pin = Math.floor(100000 + Math.random() * 900000);
    return { success: true, code, pin };
  },

  async markFeePaid(studentId) {
    await delay(500);
    return { success: true };
  }
};