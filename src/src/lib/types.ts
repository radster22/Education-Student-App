// Shared TypeScript interfaces for the application

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'student' | 'teacher';
  avatar?: string;
}

export interface CourseMaterial {
  id: string;
  name: string;
  type: 'pdf' | 'doc' | 'video' | 'image';
  url: string;
  uploadedBy: string;
  uploadedAt: Date;
  size?: string;
}

export interface Course {
  id: string;
  title: string;
  subject: string;
  description: string;
  instructor: string;
  students: number;
  schedule: string;
  progress?: number;
  materials: CourseMaterial[];
}

export interface ChatMessage {
  id: string;
  sender: string;
  senderId: string;
  senderRole: 'student' | 'teacher' | 'system';
  message: string;
  timestamp: Date;
  courseId: string;
  subject: string;
  isAI?: boolean;
  attachments?: CourseMaterial[];
}

export interface ChatThread {
  id: string;
  courseId: string;
  studentId: string;
  teacherId: string;
  messages: ChatMessage[];
  lastMessage: Date;
  unreadCount: number;
  status: 'open' | 'resolved';
}

export interface PracticeTest {
  id: string;
  title: string;
  subject: string;
  questions: number;
  duration: number;
  completed: boolean;
  score?: number;
}

export type ViewType = 'landing' | 'student' | 'teacher' | 'chat' | 'teacher-chat';
