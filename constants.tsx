
import { Branch, DayTimetable, SharedNote } from './types';

export const BRANCHES: Branch[] = [
  'Computer Science',
  'Electronics',
  'Mechanical',
  'Civil',
  'Business Admin'
];

export const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

export const MOCK_TIMETABLES: Record<Branch, DayTimetable[]> = {
  'Computer Science': [
    {
      day: 'Monday',
      classes: [
        { id: '1', subject: 'Data Structures', startTime: '09:00', endTime: '10:30', faculty: 'Dr. Smith', room: 'LHC-101', type: 'Lecture' },
        { id: '2', subject: 'Operating Systems', startTime: '10:45', endTime: '12:15', faculty: 'Prof. Johnson', room: 'LHC-102', type: 'Lecture' },
        { id: '3', subject: 'Database Lab', startTime: '13:30', endTime: '15:30', faculty: 'Mr. White', room: 'Lab-3', type: 'Lab' },
      ]
    },
    {
      day: 'Tuesday',
      classes: [
        { id: '4', subject: 'Algorithms', startTime: '09:00', endTime: '10:30', faculty: 'Dr. Ray', room: 'LHC-201', type: 'Lecture' },
        { id: '5', subject: 'Software Eng.', startTime: '11:00', endTime: '12:30', faculty: 'Ms. Clara', room: 'LHC-202', type: 'Lecture' },
      ]
    }
  ],
  'Electronics': [
    {
      day: 'Monday',
      classes: [
        { id: 'e1', subject: 'Circuit Theory', startTime: '09:00', endTime: '10:30', faculty: 'Dr. Brown', room: 'B-101', type: 'Lecture' },
        { id: 'e2', subject: 'Digital Electronics', startTime: '11:00', endTime: '12:30', faculty: 'Prof. Green', room: 'B-102', type: 'Lecture' },
      ]
    }
  ],
  'Mechanical': [],
  'Civil': [],
  'Business Admin': []
};

export const MOCK_SHARED_NOTES: SharedNote[] = [
  {
    id: 'sn1',
    uploaderName: 'Alice',
    branch: 'Computer Science',
    subject: 'Data Structures',
    topic: 'Binary Search Trees',
    semester: 3,
    fileType: 'image',
    fileUrl: 'https://picsum.photos/400/500?random=1',
    timestamp: Date.now() - 86400000
  },
  {
    id: 'sn2',
    uploaderName: 'Bob',
    branch: 'Computer Science',
    subject: 'Algorithms',
    topic: 'Dynamic Programming',
    semester: 4,
    fileType: 'pdf',
    fileUrl: 'https://picsum.photos/400/500?random=2',
    timestamp: Date.now() - 172800000
  }
];
