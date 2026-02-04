import React from 'react';
import { AppProvider, useApp } from '../lib/context';
import RootLayout from './layout';
import LandingPage from './landing/page';
import StudentPage from './student/page';
import TeacherPage from './teacher/page';
import ChatPage from './student/chat/page';
import TeacherChatPage from './teacher/chat/page';

function AppRouter() {
  const { currentView } = useApp();

  switch (currentView) {
    case 'landing':
      return <LandingPage />;
    case 'student':
      return <StudentPage />;
    case 'teacher':
      return <TeacherPage />;
    case 'chat':
      return <ChatPage />;
    case 'teacher-chat':
      return <TeacherChatPage />;
    default:
      return <LandingPage />;
  }
}

export default function App() {
  return (
    <AppProvider>
      <RootLayout>
        <AppRouter />
      </RootLayout>
    </AppProvider>
  );
}
