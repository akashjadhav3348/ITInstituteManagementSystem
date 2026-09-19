export interface Batch {
  id: string;
  courseId: string;
  batchName: string;
  teacherId: string;
  startDate: Date;
  endDate: Date;
  maxCapacity: number;
  roomNumber: string;
  scheduleDays: string[];
  startTime: string;
  endTime: string;
  status: 'Upcoming' | 'Ongoing' | 'Completed' | 'Cancelled';
  enrolledCount: number;
  createdAt: Date;
  updatedAt: Date;
}