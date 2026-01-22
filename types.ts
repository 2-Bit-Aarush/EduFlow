
export type Branch = 'Computer Science' | 'Electronics' | 'Mechanical' | 'Civil' | 'Business Admin';

export interface UserProfile {
  name: string;
  branch: Branch;
  semester: number;
}

export interface ClassSession {
  id: string;
  subject: string;
  startTime: string; // HH:mm format
  endTime: string;
  faculty?: string;
  room?: string;
  type?: 'Lecture' | 'Lab' | 'Seminar';
}

export interface DayTimetable {
  day: string;
  classes: ClassSession[];
}

export interface Note {
  id: string;
  content: string;
  timestamp: number;
}

export interface Reminder {
  id: string;
  title: string;
  completed: boolean;
  dueDate?: string;
}

export interface SharedNote {
  id: string;
  uploaderName: string;
  branch: Branch;
  subject: string;
  topic: string;
  semester: number;
  fileType: 'image' | 'pdf';
  fileUrl: string;
  timestamp: number;
}
