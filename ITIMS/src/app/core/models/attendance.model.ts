export interface Attendance {
  id: string;
  batchId: string;
  studentId: string;
  date: Date;
  status: 'Present' | 'Absent' | 'Late' | 'Excused';
  remarks: string;
  createdAt: Date;
  updatedAt: Date;
}