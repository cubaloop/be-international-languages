export type Language = 'en' | 'es';

export type UserRole = 'student' | 'teacher' | 'admin' | 'guest';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  targetLanguage?: 'English' | 'Spanish';
  currentLevel?: string;
  targetLevel?: string;
}

export interface TeacherProfile {
  id: string;
  name: string;
  title: string;
  headline: string;
  bio: string;
  avatar: string;
  location: string;
  languages: string[];
  hourlyRate: number;
  trialRate: number;
  rating: number;
  reviewsCount: number;
  hoursTaught: number;
  qualifications: string[];
  certifications: string[];
  videoUrl?: string;
  googleCalendarConnected: boolean;
  zoomConnected: boolean;
  zoomMeetingLink?: string;
  whatsapp: string;
  specialties: string[];
}

export interface Booking {
  id: string;
  studentName: string;
  studentEmail: string;
  studentPhone?: string;
  teacherId: string;
  teacherName: string;
  language: 'English' | 'Spanish';
  lessonType: 'trial' | 'regular' | 'package';
  date: string;
  time: string;
  durationMinutes: number;
  status: 'confirmed' | 'completed' | 'cancelled';
  price: number;
  paid: boolean;
  zoomLink: string;
  notes?: string;
  createdAt: string;
}

export interface Lesson {
  id: string;
  title: string;
  titleEs: string;
  description: string;
  descriptionEs: string;
  language: 'English' | 'Spanish';
  level: 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';
  category: string;
  categoryEs: string;
  duration: string;
  videoUrl: string;
  thumbnail: string;
  downloadableResourceUrl?: string;
  resourceName?: string;
  keyTakeaways: string[];
  keyTakeawaysEs: string[];
  isLocked?: boolean;
}

export interface DiagnosticQuestion {
  id: number;
  language: 'English' | 'Spanish';
  level: 'A1' | 'A2' | 'B1' | 'B2' | 'C1';
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  explanationEs: string;
}

export interface DiagnosticResult {
  id: string;
  date: string;
  language: 'English' | 'Spanish';
  score: number;
  totalQuestions: number;
  percentage: number;
  estimatedLevel: string;
  recommendedTrack: string;
  feedback: string;
}

export interface PlatformStats {
  totalRevenue: number;
  activeStudents: number;
  totalBookings: number;
  totalHoursTaught: number;
  averageRating: number;
  completedTrials: number;
}
