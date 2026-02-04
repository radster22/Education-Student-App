import React, { useState, useRef, useEffect } from 'react';
import { Button } from '../../../../components/ui/button';
import { Input } from '../../../../components/ui/input';
import { Avatar, AvatarFallback } from '../../../../components/ui/avatar';
import { ScrollArea } from '../../../../components/ui/scroll-area';
import { Badge } from '../../../../components/ui/badge';
import { 
  ArrowLeft, 
  Menu, 
  Send, 
  Bot,
  User,
  PanelLeftClose,
  PanelLeft,
  Plus,
  Brain,
  FileText
} from 'lucide-react';
import { useApp } from '../../../lib/context';
import { ChatMessage } from '../../../lib/types';

export default function ChatPage() {
  const { selectedCourse, setCurrentView, courses, setSelectedCourse, currentUser } = useApp();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [inputMessage, setInputMessage] = useState('');
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      sender: 'AI Assistant',
      message: `Welcome to ${selectedCourse?.title || 'the course'}! I'm here to help you learn. Feel free to ask me any questions about the course material.`,
      timestamp: new Date(),
      subject: selectedCourse?.subject || '',
      isAI: true,
      senderId: '',
      senderRole: 'student',
      courseId: ''
    }
  ]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chatMessages]);

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    const newMessage: ChatMessage = {
      id: Date.now().toString(),
      sender: currentUser?.name || 'You',
      message: inputMessage,
      timestamp: new Date(),
      subject: selectedCourse?.subject || '',
      isAI: false,
      senderId: '',
      senderRole: 'student',
      courseId: ''
    };

    setChatMessages([...chatMessages, newMessage]);
    setInputMessage('');
    
    try {
      const res = await fetch("http://127.0.0.1:8000/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: inputMessage, history: chatMessages }),
      });

      if (!res.ok) throw new Error(`Server error: ${res.statusText}`);

      const data = await res.json();
      console.log("AI Response:", data);

      const aiResponse: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: "AI Assistant",
        message: data.reply,
        timestamp: new Date(),
        subject: selectedCourse?.subject || "",
        isAI: true,
        senderId: "",
        senderRole: "student",
        courseId: "",
      };

      setChatMessages((prev) => [...prev, aiResponse]);

    } catch (err) {
      console.error("Error fetching AI reply:", err);

      // fallback message (used if API fails or is offline)
      const fallback: ChatMessage = {
        id: (Date.now() + 2).toString(),
        sender: "AI Assistant",
        message: "The AI assistant is currently offline. Please try again later.",
        timestamp: new Date(),
        subject: selectedCourse?.subject || "",
        isAI: true,
        senderId: "",
        senderRole: "student",
        courseId: "",
      };

      setChatMessages((prev) => [...prev, fallback]);
    }

  };

  const handleCourseSelect = (courseId: string) => {
    const course = courses.find(c => c.id === courseId);
    if (course) {
      setSelectedCourse(course);
      setChatMessages([
        {
          id: '1',
          sender: 'AI Assistant',
          message: `Welcome to ${course.title}! I'm here to help you learn. Feel free to ask me any questions about the course material.`,
          timestamp: new Date(),
          subject: course.subject,
          isAI: true,
          senderId: '',
          senderRole: 'student',
          courseId: ''
        }
      ]);
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <div 
        className={`bg-white border-r border-gray-200 transition-all duration-300 ${
          sidebarOpen ? 'w-64' : 'w-0'
        } overflow-hidden flex flex-col`}
      >
        <div className="p-4 border-b flex items-center justify-between">
          <h2 className="text-lg">My Courses</h2>
          <Button 
            variant="ghost" 
            size="sm"
            onClick={() => setSidebarOpen(false)}
          >
            <PanelLeftClose className="h-4 w-4" />
          </Button>
        </div>

        <ScrollArea className="flex-1">
          <div className="p-2 space-y-1">
            {courses.map((course) => (
              <div
                key={course.id}
                onClick={() => handleCourseSelect(course.id)}
                className={`p-3 rounded cursor-pointer transition-colors ${
                  selectedCourse?.id === course.id 
                    ? 'bg-indigo-50 border border-indigo-200' 
                    : 'hover:bg-gray-100'
                }`}
              >
                <div className="flex items-start space-x-3">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm truncate">{course.title}</p>
                    <p className="text-xs text-gray-500 truncate">{course.subject}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>

        <div className="p-4 border-t">
          <Button variant="outline" className="w-full" size="sm">
            <Plus className="h-4 w-4 mr-2" />
            New Chat
          </Button>
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="bg-white border-b px-4 py-3 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            {!sidebarOpen && (
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => setSidebarOpen(true)}
              >
                <PanelLeft className="h-5 w-5" />
              </Button>
            )}
            <div>
              <h1 className="text-lg">{selectedCourse?.title || 'Course Chat'}</h1>
              <p className="text-sm text-gray-500">{selectedCourse?.subject || 'Subject'}</p>
            </div>
          </div>
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => setCurrentView('student')}
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Dashboard
          </Button>
        </div>

        {/* Messages Area */}
        <ScrollArea className="flex-1 p-4 h-[calc(100vh-180px)] overflow-y-auto">
          <div className="max-w-3xl mx-auto space-y-6">
            {chatMessages.map((message) => (
              <div 
                key={message.id} 
                className={`flex space-x-3 ${message.isAI ? '' : 'flex-row-reverse space-x-reverse'}`}
              >
                <Avatar className="h-8 w-8 mt-1">
                  {message.isAI ? (
                    <div className="h-full w-full bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center">
                      <Bot className="h-5 w-5 text-white" />
                    </div>
                  ) : (
                    <AvatarFallback className="bg-blue-500 text-white">
                      {message.sender.charAt(0)}
                    </AvatarFallback>
                  )}
                </Avatar>
                <div className={`flex-1 ${message.isAI ? '' : 'flex justify-end'}`}>
                  <div 
                    className={`inline-block px-4 py-3 rounded-lg max-w-2xl ${
                      message.isAI 
                        ? 'bg-white border border-gray-200' 
                        : 'bg-indigo-600 text-white'
                    }`}
                  >
                    <div className="flex items-center space-x-2 mb-1">
                      <span className={`text-sm ${message.isAI ? 'text-gray-900' : 'text-white'}`}>
                        {message.sender}
                      </span>
                      <span className={`text-xs ${message.isAI ? 'text-gray-500' : 'text-indigo-200'}`}>
                        {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                    <p className={`text-sm ${message.isAI ? 'text-gray-700' : 'text-white'}`}>
                      {message.message}
                    </p>
                  </div>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>
        </ScrollArea>

        {/* Input Area */}
        <div className="bg-white border-t p-4">
          <div className="max-w-3xl mx-auto">
            <div className="flex space-x-2">
              <Input 
                placeholder="Ask a question about the course..."
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                    handleSendMessage();
                  }
                }}
                className="flex-1"
              />
              <Button onClick={handleSendMessage}>
                <Send className="h-4 w-4" />
              </Button>
            </div>
            <p className="text-xs text-gray-500 mt-2 text-center">
              AI-powered learning assistant • Powered by LLM Middleware
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
