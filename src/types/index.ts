export interface AttendanceCourse {
  id: string;
  code: string;
  name: string;
  attended: number;
  total: number;
  credits: number;
  type: 'Theory' | 'Lab' | 'Embedded';
}

export interface ExamDetail {
  id: string;
  courseCode: string;
  courseName: string;
  type: string;
  session: 'FN' | 'AN';
  date: string;
  time: string;
  venue: string;
  room: string;
  row: string;
  bench: string;
  daysRemaining: number;
}

export interface SubjectGrade {
  code: string;
  name: string;
  credits: number;
  grade: 'A+' | 'A' | 'B+' | 'B' | 'C' | 'D' | 'F';
  gradePoint: number;
  cat1: number; // max 15
  cat2: number; // max 50 (or 15 weighted)
  da: number;   // max 10
  quiz: number; // max 10
}

export interface CalendarEvent {
  date: string; // YYYY-MM-DD
  dayNumber: number;
  dayName: string;
  dayOrder: string;
  isInstructional: boolean;
  events: {
    title: string;
    time?: string;
    type: 'exam' | 'assignment' | 'holiday' | 'event';
  }[];
  description: string;
}

export interface AppScreen {
  id: string;
  title: string;
  badge: string;
  badgeColor: 'pink' | 'indigo' | 'emerald' | 'cyan';
  description: string;
  image: string;
  category: 'Academics' | 'Schedule' | 'Settings';
  alt: string;
}
