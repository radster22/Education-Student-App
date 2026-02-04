import React, { useState, useRef, useEffect } from 'react';
import { Button } from '../../../../components/ui/button';
import { Input } from '../../../../components/ui/input';
import { Avatar, AvatarFallback } from '../../../../components/ui/avatar';
import { ScrollArea } from '../../../../components/ui/scroll-area';
import { Badge } from '../../../../components/ui/badge';
import { Card } from '../../../../components/ui/card';
import { 
  ArrowLeft, 
  Send, 
  Upload,
  FileText,
  X,
  PanelLeftClose,
  PanelLeft,
  MessageSquare
} from 'lucide-react';
import { useApp } from '../../../lib/context';
import { ChatMessage, ChatThread } from '../../../lib/types';
import { toast } from 'sonner@2.0.3';

export default function TeacherChatPage() {
  const { selectedCourse, setCurrentView, currentUser, chatThreads, setChatThreads, selectedThread, setSelectedThread } = useApp();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [inputMessage, setInputMessage] = useState('');
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const [activeMessages, setActiveMessages] = useState<ChatMessage[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Initialize with sample student threads for the selected course
  useEffect(() => {
    if (selectedCourse && chatThreads.length === 0) {
      const sampleThreads: ChatThread[] = [
        {
          id: 't1',
          courseId: selectedCourse.id,
          studentId: 's1',
          teacherId: currentUser?.id || 't1',
          messages: [],
          lastMessage: new Date(),
          unreadCount: 1,
          status: 'open'
        }
      ];
      setChatThreads(sampleThreads);
      setSelectedThread(sampleThreads[0]);
    }
  }, [selectedCourse, chatThreads, setChatThreads, setSelectedThread, currentUser]);

  // Load messages when thread is selected
  useEffect(() => {
    if (selectedThread) {
      setActiveMessages(selectedThread.messages);
    }
  }, [selectedThread]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [activeMessages]);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    setUploadedFiles([...uploadedFiles, ...files]);
    toast.success(`${files.length} file(s) selected`);
  };

  const removeFile = (index: number) => {
    setUploadedFiles(uploadedFiles.filter((_, i) => i !== index));
  };

  const handleSendMessage = () => {
    if (!inputMessage.trim() && uploadedFiles.length === 0) return;
    if (!selectedThread) return;

    const attachments = uploadedFiles.map((file, index) => ({
      id: `attach-${Date.now()}-${index}`,
      name: file.name,
      type: file.type.includes('pdf') ? 'pdf' as const : 'doc' as const,
      url: URL.createObjectURL(file),
      uploadedBy: currentUser?.name || 'Teacher',
      uploadedAt: new Date(),
      size: `${(file.size / 1024 / 1024).toFixed(2)} MB`
    }));

    const newMessage: ChatMessage = {
      id: Date.now().toString(),
      sender: currentUser?.name || 'Teacher',
      senderId: currentUser?.id || 't1',
      senderRole: 'teacher',
      message: inputMessage,
      timestamp: new Date(),
      courseId: selectedCourse?.id || '',
      attachments: attachments.length > 0 ? attachments : undefined
    };

    const updatedMessages = [...activeMessages, newMessage];
    setActiveMessages(updatedMessages);
    
    // Update thread
    const updatedThread = {
      ...selectedThread,
      messages: updatedMessages,
      lastMessage: new Date()
    };
    setSelectedThread(updatedThread);
    setChatThreads(chatThreads.map(t => t.id === selectedThread.id ? updatedThread : t));

    setInputMessage('');
    setUploadedFiles([]);

    if (attachments.length > 0) {
      toast.success('Document uploaded and will be available as context for students');
    }
  };

  const courseChatThreads = chatThreads.filter(t => t.courseId === selectedCourse?.id);

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <div 
        className={`bg-white border-r border-gray-200 transition-all duration-300 ${
          sidebarOpen ? 'w-64' : 'w-0'
        } overflow-hidden flex flex-col`}
      >
        <div className="p-4 border-b flex items-center justify-between">
          <h2 className="text-lg">Student Chats</h2>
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
            {courseChatThreads.length === 0 ? (
              <div className="p-4 text-center text-gray-500">
                <MessageSquare className="h-8 w-8 mx-auto mb-2 opacity-50" />
                <p className="text-sm">No active chats yet</p>
              </div>
            ) : (
              courseChatThreads.map((thread) => (
                <div
                  key={thread.id}
                  onClick={() => setSelectedThread(thread)}
                  className={`p-3 rounded cursor-pointer transition-colors ${
                    selectedThread?.id === thread.id 
                      ? 'bg-green-50 border border-green-200' 
                      : 'hover:bg-gray-100'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center space-x-2">
                        <p className="text-sm">Student #{thread.studentId}</p>
                        {thread.unreadCount > 0 && (
                          <Badge variant="destructive" className="text-xs">
                            {thread.unreadCount}
                          </Badge>
                        )}
                      </div>
                      <p className="text-xs text-gray-500 truncate">
                        {thread.messages[thread.messages.length - 1]?.message || 'No messages yet'}
                      </p>
                    </div>
                    <Badge variant={thread.status === 'open' ? 'default' : 'secondary'} className="text-xs ml-2">
                      {thread.status}
                    </Badge>
                  </div>
                </div>
              ))
            )}
          </div>
        </ScrollArea>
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
              <p className="text-sm text-gray-500">
                Helping students with {selectedCourse?.subject || 'this course'}
              </p>
            </div>
          </div>
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => setCurrentView('teacher')}
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Dashboard
          </Button>
        </div>

        {/* Course Materials Context */}
        {selectedCourse && selectedCourse.materials.length > 0 && (
          <div className="bg-blue-50 border-b px-4 py-2">
            <div className="flex items-center space-x-2">
              <FileText className="h-4 w-4 text-blue-600" />
              <p className="text-sm text-blue-800">
                <strong>{selectedCourse.materials.length}</strong> course material(s) available as AI context for students
              </p>
            </div>
          </div>
        )}

        {/* Messages Area */}
        <ScrollArea className="flex-1 p-4">
          <div className="max-w-3xl mx-auto space-y-6">
            {activeMessages.length === 0 ? (
              <div className="text-center py-12">
                <MessageSquare className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500">No messages yet</p>
                <p className="text-sm text-gray-400 mt-2">Students can reach out to you with questions</p>
              </div>
            ) : (
              activeMessages.map((message) => (
                <div 
                  key={message.id} 
                  className={`flex space-x-3 ${message.senderRole === 'teacher' ? 'flex-row-reverse space-x-reverse' : ''}`}
                >
                  <Avatar className="h-8 w-8 mt-1">
                    <AvatarFallback className={message.senderRole === 'teacher' ? 'bg-green-500 text-white' : 'bg-blue-500 text-white'}>
                      {message.sender.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  <div className={`flex-1 ${message.senderRole === 'teacher' ? 'flex justify-end' : ''}`}>
                    <div 
                      className={`inline-block px-4 py-3 rounded-lg max-w-2xl ${
                        message.senderRole === 'teacher'
                          ? 'bg-green-600 text-white' 
                          : 'bg-white border border-gray-200'
                      }`}
                    >
                      <div className="flex items-center space-x-2 mb-1">
                        <span className={`text-sm ${message.senderRole === 'teacher' ? 'text-white' : 'text-gray-900'}`}>
                          {message.sender}
                        </span>
                        <span className={`text-xs ${message.senderRole === 'teacher' ? 'text-green-200' : 'text-gray-500'}`}>
                          {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>
                      <p className={`text-sm ${message.senderRole === 'teacher' ? 'text-white' : 'text-gray-700'}`}>
                        {message.message}
                      </p>
                      {message.attachments && message.attachments.length > 0 && (
                        <div className="mt-3 space-y-2">
                          {message.attachments.map((file) => (
                            <div key={file.id} className={`flex items-center space-x-2 p-2 rounded ${
                              message.senderRole === 'teacher' ? 'bg-green-700' : 'bg-gray-50'
                            }`}>
                              <FileText className={`h-4 w-4 ${message.senderRole === 'teacher' ? 'text-white' : 'text-gray-600'}`} />
                              <span className={`text-xs flex-1 ${message.senderRole === 'teacher' ? 'text-white' : 'text-gray-700'}`}>
                                {file.name}
                              </span>
                              <span className={`text-xs ${message.senderRole === 'teacher' ? 'text-green-200' : 'text-gray-500'}`}>
                                {file.size}
                              </span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))
            )}
            <div ref={messagesEndRef} />
          </div>
        </ScrollArea>

        {/* Input Area */}
        <div className="bg-white border-t p-4">
          <div className="max-w-3xl mx-auto space-y-3">
            {/* File Upload Preview */}
            {uploadedFiles.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {uploadedFiles.map((file, index) => (
                  <Card key={index} className="p-2 flex items-center space-x-2">
                    <FileText className="h-4 w-4 text-gray-600" />
                    <span className="text-xs max-w-32 truncate">{file.name}</span>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-6 w-6 p-0"
                      onClick={() => removeFile(index)}
                    >
                      <X className="h-3 w-3" />
                    </Button>
                  </Card>
                ))}
              </div>
            )}

            {/* Message Input */}
            <div className="flex space-x-2">
              <input
                ref={fileInputRef}
                type="file"
                multiple
                accept=".pdf,.doc,.docx"
                className="hidden"
                onChange={handleFileSelect}
              />
              <Button
                variant="outline"
                size="sm"
                onClick={() => fileInputRef.current?.click()}
                title="Upload documents (will be available as context for students)"
              >
                <Upload className="h-4 w-4" />
              </Button>
              <Input 
                placeholder="Type your response to help the student..."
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
            <p className="text-xs text-gray-500 text-center">
              Upload documents to provide additional context • Files will be used by AI to help students
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
