import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../../components/ui/card';
import { Badge } from '../../../components/ui/badge';
import { 
  BookOpen, 
  MessageCircle, 
  Calendar, 
  Upload, 
  BarChart3, 
  Brain, 
  Bell, 
  PlusCircle,
  GraduationCap,
  User
} from 'lucide-react';
import { useApp } from '../../lib/context';
import { toast } from 'sonner';
import { User as UserType } from '../../lib/types';

export default function LandingPage() {
  const { setCurrentUser, setCurrentView } = useApp();

  const handleLogin = (role: 'student' | 'teacher') => {
    const user: UserType = {
      id: '1',
      name: role === 'student' ? 'Student User' : 'Teacher User',
      email: role === 'student' ? 'student@example.com' : 'teacher@example.com',
      role: role,
      avatar: ''
    };
    setCurrentUser(user);
    setCurrentView(role);
    toast.success(`Welcome ${user.name}!`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="max-w-4xl w-full">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-6">
            <GraduationCap className="h-16 w-16 text-indigo-600 mr-4" />
            <h1 className="text-6xl text-indigo-600">New Canvas</h1>
          </div>
          <p className="text-xl text-gray-600 mb-8">
            Intelligent Learning Platform with AI-Powered Assistance
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <Card className="hover:shadow-lg transition-shadow cursor-pointer group" 
                onClick={() => handleLogin('student')}>
            <CardHeader className="text-center">
              <div className="mx-auto w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4 group-hover:bg-blue-200 transition-colors">
                <User className="h-8 w-8 text-blue-600" />
              </div>
              <CardTitle className="text-2xl text-blue-600">Student Portal</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-gray-600 mb-6">
                Access your courses, join subject discussions, take practice tests, and stay on track with personalized reminders.
              </p>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="flex items-center justify-center p-2 bg-blue-50 rounded">
                  <BookOpen className="h-4 w-4 mr-2 text-blue-600" />
                  Join Courses
                </div>
                <div className="flex items-center justify-center p-2 bg-blue-50 rounded">
                  <MessageCircle className="h-4 w-4 mr-2 text-blue-600" />
                  Subject Chats
                </div>
                <div className="flex items-center justify-center p-2 bg-blue-50 rounded">
                  <Brain className="h-4 w-4 mr-2 text-blue-600" />
                  Practice Tests
                </div>
                <div className="flex items-center justify-center p-2 bg-blue-50 rounded">
                  <Bell className="h-4 w-4 mr-2 text-blue-600" />
                  Reminders
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow cursor-pointer group" 
                onClick={() => handleLogin('teacher')}>
            <CardHeader className="text-center">
              <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4 group-hover:bg-green-200 transition-colors">
                <GraduationCap className="h-8 w-8 text-green-600" />
              </div>
              <CardTitle className="text-2xl text-green-600">Teacher Portal</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-gray-600 mb-6">
                Create and manage courses, upload learning materials, set schedules, and monitor student progress with AI insights.
              </p>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="flex items-center justify-center p-2 bg-green-50 rounded">
                  <PlusCircle className="h-4 w-4 mr-2 text-green-600" />
                  Create Courses
                </div>
                <div className="flex items-center justify-center p-2 bg-green-50 rounded">
                  <Upload className="h-4 w-4 mr-2 text-green-600" />
                  Upload Materials
                </div>
                <div className="flex items-center justify-center p-2 bg-green-50 rounded">
                  <Calendar className="h-4 w-4 mr-2 text-green-600" />
                  Define Schedules
                </div>
                <div className="flex items-center justify-center p-2 bg-green-50 rounded">
                  <BarChart3 className="h-4 w-4 mr-2 text-green-600" />
                  Monitor Students
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="mt-12 text-center">
          <h3 className="text-2xl mb-4">Powered by AI</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="p-4 bg-white rounded-lg shadow">
              <Brain className="h-8 w-8 text-purple-600 mx-auto mb-2" />
              <h4 className="mb-2">Smart Learning</h4>
              <p className="text-sm text-gray-600">AI-powered content adaptation and personalized learning paths</p>
            </div>
            <div className="p-4 bg-white rounded-lg shadow">
              <BarChart3 className="h-8 w-8 text-purple-600 mx-auto mb-2" />
              <h4 className="mb-2">Progress Analytics</h4>
              <p className="text-sm text-gray-600">Intelligent monitoring and engagement pattern analysis</p>
            </div>
            <div className="p-4 bg-white rounded-lg shadow">
              <MessageCircle className="h-8 w-8 text-purple-600 mx-auto mb-2" />
              <h4 className="mb-2">Interactive Support</h4>
              <p className="text-sm text-gray-600">AI assistant for query rephrasing and explanations</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
