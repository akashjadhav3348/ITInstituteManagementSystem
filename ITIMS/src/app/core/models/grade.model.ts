export interface Grade {
  id: string;
  assessmentId: string;
  studentId: string;
  marksObtained: number;
  maxMarks: number;
  percentage: number;
  grade: string;
  feedback: string;
  isPublished: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface Assessment {
  id: string;
  batchId: string;
  title: string;
  assessmentType: 'Quiz' | 'Assignment' | 'Exam' | 'Project';
  maxMarks: number;
  weightagePercentage: number;
  dueDate: Date;
  createdAt: Date;
  updatedAt: Date;
}