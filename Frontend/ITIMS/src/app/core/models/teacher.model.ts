export interface Teacher {
  id: string;
  userId: string;
  employeeCode: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  qualifications: string;
  experienceYears: number;
  specialityTags: string[];
  weeklyAvailability: WeeklyAvailability[];
  status: 'Active' | 'Inactive';
  createdAt: Date;
  updatedAt: Date;
}

export interface WeeklyAvailability {
  dayOfWeek: string;
  startTime: string;
  endTime: string;
}