import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../../components/ui/card';
import { Button } from '../../../components/ui/button';
import { Badge } from '../../../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../../components/ui/tabs';
import { Avatar, AvatarFallback } from '../../../components/ui/avatar';
import { Progress } from '../../../components/ui/progress';
import { Input } from '../../../components/ui/input';
import { 
  BookOpen, 
  MessageCircle, 
  BarChart3, 
  Brain, 
  PlusCircle,
  Play,
  CheckCircle2,
  GraduationCap,
  LogOut
} from 'lucide-react';
import { useApp } from '../../lib/context';
import { toast } from 'sonner';

export default function StudentPage() {
  const { 
    currentUser, 
    setCurrentUser, 
    setCurrentView, 
    courses, 
    practiceTests,
    messages,
    setSelectedCourse
  } = useApp();

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentView('landing');
    toast.success('Logged out successfully');
  };

  const handleContinueLearning = (courseId: string) => {
    const course = courses.find(c => c.id === courseId);
    if (course) {
      setSelectedCourse(course);
      setCurrentView('chat');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center">
              <GraduationCap className="h-8 w-8 text-indigo-600 mr-3" />
              <h1 className="text-2xl text-indigo-600">New Canvas</h1>
            </div>
            <div className="flex items-center space-x-4">
              <Badge variant="outline" className="text-blue-600 border-blue-200">Student</Badge>
              <Avatar>
                <AvatarFallback>{currentUser?.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <span>{currentUser?.name}</span>
              <Button variant="outline" size="sm" onClick={handleLogout}>
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h2 className="text-3xl mb-2">Welcome back, {currentUser?.name}!</h2>
          <p className="text-gray-600">Continue your learning journey</p>
        </div>

        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="courses">My Courses</TabsTrigger>
            <TabsTrigger value="practice">Practice Tests</TabsTrigger>
            <TabsTrigger value="chat">Subject Chats</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid md:grid-cols-3 gap-6">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm">Enrolled Courses</CardTitle>
                  <BookOpen className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl">{courses.length}</div>
                  <p className="text-xs text-muted-foreground">Active this semester</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm">Practice Tests</CardTitle>
                  <Brain className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl">{practiceTests.filter(t => t.completed).length}/{practiceTests.length}</div>
                  <p className="text-xs text-muted-foreground">Completed this week</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm">Average Score</CardTitle>
                  <BarChart3 className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl">--</div>
                  <p className="text-xs text-muted-foreground">No data yet</p>
                </CardContent>
              </Card>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Recent Activity</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="text-center py-8 text-gray-500">
                    <p className="text-sm">No recent activity</p>
                    <p className="text-xs mt-2">Your activities will appear here</p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Weekly Reminders</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="text-center py-8 text-gray-500">
                    <p className="text-sm">No reminders</p>
                    <p className="text-xs mt-2">Your reminders will appear here</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="courses" className="space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-xl">My Courses</h3>
              <Button>
                <PlusCircle className="h-4 w-4 mr-2" />
                Join New Course
              </Button>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {courses.map((course) => (
                <Card key={course.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-lg">{course.title}</CardTitle>
                        <p className="text-sm text-gray-600">{course.instructor}</p>
                      </div>
                      <Badge variant="outline">{course.subject}</Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-sm text-gray-700">{course.description}</p>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Progress</span>
                        <span>{course.progress}%</span>
                      </div>
                      <Progress value={course.progress} className="h-2" />
                    </div>
                    <div className="text-sm">
                      <p className="text-gray-600">{course.schedule}</p>
                      <p className="text-gray-600">{course.students} students</p>
                    </div>
                    <Button 
                      variant="outline" 
                      className="w-full"
                      onClick={() => handleContinueLearning(course.id)}
                    >
                      <BookOpen className="h-4 w-4 mr-2" />
                      Continue Learning
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="practice" className="space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-xl">Practice Tests</h3>
              <Button>
                <Brain className="h-4 w-4 mr-2" />
                AI-Generated Quiz
              </Button>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {practiceTests.map((test) => (
                <Card key={test.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-lg">{test.title}</CardTitle>
                        <Badge variant="outline">{test.subject}</Badge>
                      </div>
                      {test.completed && (
                        <Badge variant="default" className="bg-green-100 text-green-800">
                          {test.score}%
                        </Badge>
                      )}
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex justify-between text-sm">
                      <span>{test.questions} questions</span>
                      <span>{test.duration} minutes</span>
                    </div>
                    <Button 
                      variant={test.completed ? "outline" : "default"} 
                      className="w-full"
                    >
                      {test.completed ? (
                        <>
                          <CheckCircle2 className="h-4 w-4 mr-2" />
                          Review Answers
                        </>
                      ) : (
                        <>
                          <Play className="h-4 w-4 mr-2" />
                          Start Test
                        </>
                      )}
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="chat" className="space-y-6">
            <div className="grid md:grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <Card>
                  <CardHeader>
                    <CardTitle>Subject Discussions</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="h-96 overflow-y-auto space-y-4 p-4 bg-gray-50 rounded">
                      {messages.filter(m => m.subject === 'Subject A').map((message) => (
                        <div key={message.id} className="flex space-x-3">
                          <Avatar className="h-8 w-8">
                            <AvatarFallback>{message.sender.charAt(0)}</AvatarFallback>
                          </Avatar>
                          <div className="flex-1">
                            <div className="flex items-center space-x-2">
                              <span className="text-sm">{message.sender}</span>
                              <span className="text-xs text-gray-500">
                                {message.timestamp.toLocaleTimeString()}
                              </span>
                            </div>
                            <p className="text-sm mt-1">{message.message}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="flex space-x-2">
                      <Input placeholder="Ask a question or share your thoughts..." className="flex-1" />
                      <Button>
                        <MessageCircle className="h-4 w-4 mr-2" />
                        Send
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
              
              <div>
                <Card>
                  <CardHeader>
                    <CardTitle>Available Chats</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {['Subject A', 'Subject B', 'Subject C'].map((subject) => (
                      <div key={subject} className="flex items-center justify-between p-3 bg-gray-50 rounded cursor-pointer hover:bg-gray-100">
                        <span className="text-sm">{subject}</span>
                        <Badge variant="secondary">0</Badge>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
