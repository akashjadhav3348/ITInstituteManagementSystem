export interface Course {
  id: string;
  courseCode: string;
  title: string;
  category: string;
  descriptionHtml: string;
  durationWeeks: number;
  feeAmount: number;
  prerequisites: string[];
  status: 'Draft' | 'Published' | 'Archived';
  createdAt: Date;
  updatedAt: Date;
}