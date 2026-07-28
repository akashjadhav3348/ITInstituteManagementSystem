export interface Enrollment {
  id: string;
  studentId: string;
  batchId: string;
  enrollmentDate: Date;
  status: 'Enrolled' | 'Dropped' | 'Completed';
  discountAmount: number;
  remarks: string;
  progressPercentage: number;
  createdAt: Date;
  updatedAt: Date;
}