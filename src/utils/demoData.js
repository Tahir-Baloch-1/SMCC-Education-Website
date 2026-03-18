// Add demo users for testing
export const initializeDemoData = () => {
  // Check if users already exist
  const existingUsers = localStorage.getItem('smcc_users');
  
  if (!existingUsers) {
    const demoUsers = [
      {
        id: 1001,
        name: 'Rahul Verma',
        email: 'rahul@smcc.edu',
        password: 'password123',
        phone: '+91 98765 43210',
        course: 'Web Development',
        batch: 'Morning (9AM-11AM)',
        enrolledCourses: ['Web Development'],
        attendance: [],
        assignments: [],
        createdAt: '2024-01-15T00:00:00.000Z',
        role: 'student'
      },
      {
        id: 1002,
        name: 'Priya Sharma',
        email: 'priya@smcc.edu',
        password: 'password123',
        phone: '+91 98765 43211',
        course: 'Artificial Intelligence',
        batch: 'Evening (6PM-8PM)',
        enrolledCourses: ['Artificial Intelligence'],
        attendance: [],
        assignments: [],
        createdAt: '2024-02-01T00:00:00.000Z',
        role: 'student'
      },
      {
        id: 1003,
        name: 'Arjun Das',
        email: 'arjun@smcc.edu',
        password: 'password123',
        phone: '+91 98765 43212',
        course: 'Freelancing Mastery',
        batch: 'Weekend (Sat-Sun)',
        enrolledCourses: ['Freelancing Mastery'],
        attendance: [],
        assignments: [],
        createdAt: '2024-01-20T00:00:00.000Z',
        role: 'student'
      }
    ];
    
    localStorage.setItem('smcc_users', JSON.stringify(demoUsers));
    
    // Also add to admin database
    const adminData = {
      students: demoUsers.map(u => ({
        id: u.id,
        name: u.name,
        email: u.email,
        phone: u.phone,
        course: u.course,
        batch: u.batch,
        enrollmentDate: u.createdAt,
        fees: 'paid',
        attendance: 85,
        lastActive: new Date().toISOString().split('T')[0]
      })),
      teachers: [
        {
          id: 1,
          name: 'Dr. Praveen Kumar',
          email: 'praveen@smcc.edu',
          department: 'Web Development',
          status: 'active',
          students: 45
        },
        {
          id: 2,
          name: 'Dr. Sarah Chen',
          email: 'sarah@smcc.edu',
          department: 'Artificial Intelligence',
          status: 'active',
          students: 32
        }
      ]
    };
    
    localStorage.setItem('smcc_admin_data', JSON.stringify(adminData));
  }
};