export const initialUsers = [
  { id: 'u-admin', name: 'Mrs. Meera Krishnan', email: 'admin@school.edu', password: 'admin123', role: 'admin', status: 'Active', phone: '+91 98450 10001' },
  { id: 'u-teacher', name: 'Mr. Rajesh Verma', email: 'teacher@school.edu', password: 'teacher123', role: 'teacher', status: 'Active', employeeId: 'EMP-101', subject: 'Mathematics', assignedClasses: ['8-A', '8-B'], experience: '10 years', availability: 'Mon-Fri 2:00 PM - 4:30 PM', phone: '+91 98450 20002', avatar: 'https://i.pravatar.cc/150?img=12' },
  { id: 'u-parent', name: 'Mrs. Priya Nair', email: 'parent@school.edu', password: 'parent123', role: 'parent', status: 'Active', phone: '+91 98450 30003', address: '14 Lotus Avenue, Bangalore', childId: 'stu-1', relationship: 'Mother', notificationsEnabled: true, avatar: 'https://i.pravatar.cc/150?img=44' },
]

export const initialStudents = [
  {
    id: 'stu-1',
    name: 'Aarav Nair',
    class: '8',
    section: 'A',
    rollNumber: '12',
    dob: '2012-05-14',
    parentId: 'u-parent',
    parentName: 'Mrs. Priya Nair',
    teacherId: 'u-teacher',
    teacherName: 'Mr. Rajesh Verma',
    avatar: 'https://i.pravatar.cc/150?img=60',
    attendancePct: 92,
    overallPct: 88,
    rank: 4,
  },
  {
    id: 'stu-2',
    name: 'Diya Kulkarni',
    class: '8',
    section: 'A',
    rollNumber: '07',
    dob: '2012-08-22',
    parentId: 'u-parent-2',
    parentName: 'Mr. Suresh Kulkarni',
    teacherId: 'u-teacher',
    teacherName: 'Mr. Rajesh Verma',
    avatar: 'https://i.pravatar.cc/150?img=49',
    attendancePct: 96,
    overallPct: 93,
    rank: 2,
  },
]

export const initialGrades = [
  { id: 'g-1', studentId: 'stu-1', studentName: 'Aarav Nair', subject: 'Mathematics', exam: 'Midterm 2026', score: 89, maxScore: 100, grade: 'A', feedback: 'Strong analytical skills.' },
  { id: 'g-2', studentId: 'stu-1', studentName: 'Aarav Nair', subject: 'Science', exam: 'Midterm 2026', score: 85, maxScore: 100, grade: 'A', feedback: 'Good lab participation.' },
  { id: 'g-3', studentId: 'stu-1', studentName: 'Aarav Nair', subject: 'English', exam: 'Midterm 2026', score: 90, maxScore: 100, grade: 'A+', feedback: 'Excellent essay writing.' },
]

export const initialAttendance = [
  { id: 'att-1', studentId: 'stu-1', studentName: 'Aarav Nair', class: '8-A', date: '2026-12-28', status: 'Present' },
  { id: 'att-2', studentId: 'stu-1', studentName: 'Aarav Nair', class: '8-A', date: '2026-12-29', status: 'Late' },
  { id: 'att-3', studentId: 'stu-2', studentName: 'Diya Kulkarni', class: '8-A', date: '2026-12-29', status: 'Present' },
]

export const initialFees = [
  {
    id: 'fee-1', studentId: 'stu-1', studentName: 'Aarav Nair',
    tuition: 32000, transport: 8000, exam: 2500, activity: 3500,
    total: 46000, paid: 30000, pending: 16000, dueDate: '2027-01-15', status: 'Partial',
  },
]

export const initialPayments = [
  { id: 'pay-1', feeId: 'fee-1', studentId: 'stu-1', studentName: 'Aarav Nair', amount: 30000, date: '2026-09-10', method: 'Simulated UPI' },
]

export const initialMessages = [
  {
    id: 'msg-1', senderId: 'u-teacher', senderName: 'Mr. Rajesh Verma',
    receiverId: 'u-parent', receiverName: 'Mrs. Priya Nair',
    studentName: 'Aarav Nair', subject: 'Great improvement in Algebra',
    body: 'Aarav performed very well in this week’s Algebra quiz. Keep up the great work!',
    date: '2026-12-28 11:20 AM', read: false,
  },
]

export const initialEvents = [
  { id: 'ev-1', title: 'Annual Science Exhibition', category: 'School Event', date: '2027-01-20', time: '09:30 AM', venue: 'Main Auditorium', organizer: 'Science Dept', description: 'Student project displays open to all parents.' },
  { id: 'ev-2', title: 'Term 2 Parent-Teacher Meet', category: 'Parent Meeting', date: '2027-01-30', time: '10:00 AM', venue: 'Class 8-A Block', organizer: 'Academic Office', description: 'One-on-one progress review.' },
]

export const initialMeetings = [
  { id: 'mt-1', parentId: 'u-parent', parentName: 'Mrs. Priya Nair', teacherId: 'u-teacher', teacherName: 'Mr. Rajesh Verma', studentName: 'Aarav Nair', date: '2027-01-05', time: '03:00 PM', type: 'Online', purpose: 'Discuss midterm prep strategy', status: 'Confirmed' },
]

export const initialHomework = [
  { id: 'hw-1', title: 'Linear Equations Worksheet', subject: 'Mathematics', class: '8-A', dueDate: '2027-01-04', description: 'Complete problems 1–15 from Chapter 4.', status: 'Pending' },
  { id: 'hw-2', title: 'Cell Structure Diagram', subject: 'Science', class: '8-A', dueDate: '2027-01-06', description: 'Label plant and animal cell organelles.', status: 'Submitted' },
]

export const initialBehavior = [
  { id: 'bh-1', studentId: 'stu-1', studentName: 'Aarav Nair', category: 'Positive', note: 'Helped organize the class library and assisted peers.', teacherName: 'Mr. Rajesh Verma', date: '2026-12-22' },
]

export const initialGallery = [
  { id: 'gal-1', title: 'Annual Sports Day 2026', category: 'Sports', url: 'https://images.unsplash.com/photo-1526676037777-05a232554f77?w=800&q=80' },
  { id: 'gal-2', title: 'Science Lab Session', category: 'Classroom', url: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=800&q=80' },
  { id: 'gal-3', title: 'Cultural Fest Dance', category: 'Cultural', url: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&q=80' },
]

export const initialNotifications = [
  { id: 'nt-1', userId: 'all', text: 'Term 2 Parent-Teacher Meet scheduled for Jan 30, 2027.', read: false, date: '2026-12-29' },
  { id: 'nt-2', userId: 'u-parent', text: 'Reminder: Fee balance of ₹16,000 due on Jan 15, 2027.', read: false, date: '2026-12-28' },
]
