import React, { useState, useRef } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../../../../components/ui/dialog';
import { Button } from '../../../../components/ui/button';
import { Input } from '../../../../components/ui/input';
import { Textarea } from '../../../../components/ui/textarea';
import { Label } from '../../../../components/ui/label';
import { Card } from '../../../../components/ui/card';
import { PlusCircle, Upload, X, FileText } from 'lucide-react';
import { useApp } from '../../../lib/context';
import { Course, CourseMaterial } from '../../../lib/types';
import { toast } from 'sonner@2.0.3';

export default function CreateCourseDialog() {
  const { addCourse, currentUser } = useApp();
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [subject, setSubject] = useState('');
  const [description, setDescription] = useState('');
  const [schedule, setSchedule] = useState('');
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    setUploadedFiles([...uploadedFiles, ...files]);
  };

  const removeFile = (index: number) => {
    setUploadedFiles(uploadedFiles.filter((_, i) => i !== index));
  };

  const handleCreateCourse = () => {
    if (!title || !subject || !description) {
      toast.error('Please fill in all required fields');
      return;
    }

    const materials: CourseMaterial[] = uploadedFiles.map((file, index) => ({
      id: `m-${Date.now()}-${index}`,
      name: file.name,
      type: file.type.includes('pdf') ? 'pdf' : 'doc',
      url: URL.createObjectURL(file),
      uploadedBy: currentUser?.name || 'Teacher',
      uploadedAt: new Date(),
      size: `${(file.size / 1024 / 1024).toFixed(2)} MB`
    }));

    const newCourse: Course = {
      id: `course-${Date.now()}`,
      title,
      subject,
      description,
      instructor: currentUser?.name || 'Teacher',
      students: 0,
      schedule: schedule || 'Schedule TBD',
      progress: 0,
      materials
    };

    addCourse(newCourse);
    toast.success(`Course "${title}" created successfully!`);
    
    // Reset form
    setTitle('');
    setSubject('');
    setDescription('');
    setSchedule('');
    setUploadedFiles([]);
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <PlusCircle className="h-4 w-4 mr-2" />
          Create New Course
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Create New Course</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4 py-4">
          {/* Course Details */}
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="title">Course Title *</Label>
              <Input
                id="title"
                placeholder="e.g., Introduction to Data Science"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="subject">Subject *</Label>
              <Input
                id="subject"
                placeholder="e.g., Data Science"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description *</Label>
            <Textarea
              id="description"
              placeholder="Brief course description..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="schedule">Schedule (Optional)</Label>
            <Input
              id="schedule"
              placeholder="e.g., Mon/Wed 10:00 AM - 11:30 AM"
              value={schedule}
              onChange={(e) => setSchedule(e.target.value)}
            />
          </div>

          {/* Course Materials Upload */}
          <div className="space-y-2">
            <Label>Course Materials (PDFs, Documents)</Label>
            <p className="text-sm text-gray-500 mb-2">
              Upload initial course materials. These will be used as context for the AI assistant.
            </p>
            
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
              <input
                ref={fileInputRef}
                type="file"
                multiple
                accept=".pdf,.doc,.docx"
                className="hidden"
                onChange={handleFileSelect}
              />
              <Upload className="h-12 w-12 text-gray-400 mx-auto mb-2" />
              <p className="text-sm text-gray-600 mb-2">
                Drag and drop files here, or click to browse
              </p>
              <Button
                variant="outline"
                size="sm"
                onClick={() => fileInputRef.current?.click()}
              >
                Select Files
              </Button>
              <p className="text-xs text-gray-500 mt-2">Supports PDF, DOC, DOCX</p>
            </div>

            {/* Uploaded Files Preview */}
            {uploadedFiles.length > 0 && (
              <div className="mt-4 space-y-2">
                <p className="text-sm">
                  {uploadedFiles.length} file(s) selected:
                </p>
                <div className="space-y-2">
                  {uploadedFiles.map((file, index) => (
                    <Card key={index} className="p-3 flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <FileText className="h-5 w-5 text-blue-600" />
                        <div>
                          <p className="text-sm">{file.name}</p>
                          <p className="text-xs text-gray-500">
                            {(file.size / 1024 / 1024).toFixed(2)} MB
                          </p>
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => removeFile(index)}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </Card>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="flex justify-end space-x-2 pt-4 border-t">
          <Button variant="outline" onClick={() => setOpen(false)}>
            Cancel
          </Button>
          <Button onClick={handleCreateCourse}>
            Create Course
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
