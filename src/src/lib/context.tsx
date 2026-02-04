import React, { createContext, useContext, useState, ReactNode } from 'react';
import { User, Course, ChatMessage, PracticeTest, ViewType, ChatThread } from './types';

interface AppContextType {
  currentUser: User | null;
  setCurrentUser: (user: User | null) => void;
  currentView: ViewType;
  setCurrentView: (view: ViewType) => void;
  courses: Course[];
  setCourses: (courses: Course[]) => void;
  practiceTests: PracticeTest[];
  setPracticeTests: (tests: PracticeTest[]) => void;
  messages: ChatMessage[];
  setMessages: (messages: ChatMessage[]) => void;
  selectedCourse: Course | null;
  setSelectedCourse: (course: Course | null) => void;
  chatThreads: ChatThread[];
  setChatThreads: (threads: ChatThread[]) => void;
  selectedThread: ChatThread | null;
  setSelectedThread: (thread: ChatThread | null) => void;
  addCourse: (course: Course) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [currentView, setCurrentView] = useState<ViewType>('landing');
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  
  // Mock data - Replace with actual data from your backend
  const [courses, setCourses] = useState<Course[]>([
    {
      id: '1',
      title: 'Sample Course A',
      subject: 'Subject A',
      description: 'Course description goes here',
      instructor: 'Instructor Name',
      students: 0,
      schedule: 'Schedule TBD',
      progress: 0,
      materials: [
        {
          id: 'm1',
          name: 'Course Introduction.pdf',
          type: 'pdf',
          url: '#',
          uploadedBy: 'Instructor Name',
          uploadedAt: new Date(),
          size: '2.5 MB'
        }
      ]
    },
    {
      id: '2',
      title: 'Sample Course B',
      subject: 'Subject B',
      description: 'Another course description',
      instructor: 'Instructor Name',
      students: 0,
      schedule: 'Schedule TBD',
      progress: 0,
      materials: []
    },
    {
      id: '3',
      title: 'Sample Course C',
      subject: 'Subject C',
      description: 'Yet another course description',
      instructor: 'Instructor Name',
      students: 0,
      schedule: 'Schedule TBD',
      progress: 0,
      materials: []
    }
  ]);

  const [practiceTests, setPracticeTests] = useState<PracticeTest[]>([
    {
      id: '1',
      title: 'Sample Test',
      subject: 'Subject A',
      questions: 0,
      duration: 0,
      completed: false
    }
  ]);

  const [messages, setMessages] = useState<ChatMessage[]>([]);

  const [chatThreads, setChatThreads] = useState<ChatThread[]>([]);
  const [selectedThread, setSelectedThread] = useState<ChatThread | null>(null);

  const addCourse = (course: Course) => {
    setCourses([...courses, course]);
  };

  return (
    <AppContext.Provider
      value={{
        currentUser,
        setCurrentUser,
        currentView,
        setCurrentView,
        courses,
        setCourses,
        practiceTests,
        setPracticeTests,
        messages,
        setMessages,
        selectedCourse,
        setSelectedCourse,
        chatThreads,
        setChatThreads,
        selectedThread,
        setSelectedThread,
        addCourse
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
