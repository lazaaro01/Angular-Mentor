export interface User {
  id: string;
  name: string;
  email: string;
  role: 'student' | 'mentor';
  avatarUrl?: string;
  bio?: string;
  completedSessions?: number;
  totalHoursed?: number;
}

export interface Mentor {
  id: string;
  name: string;
  email: string;
  specialty: string;
  level: 'Junior' | 'Pleno' | 'Senior' | 'Specialist';
  description: string;
  avatarUrl: string;
  pricePerHour: number;
  rating: number;
  categories: string[];
}

export interface Appointment {
  id: string;
  mentorId: string;
  mentorName: string;
  studentId: string;
  date: string;
  time: string;
  status: 'scheduled' | 'cancelled' | 'completed';
  topic?: string;
}

export interface AuthResponse {
  user: User;
  token: string;
}
