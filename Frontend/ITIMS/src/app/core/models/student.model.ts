export interface Student {
  id: string;
  userId: string;
  studentCode: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dateOfBirth: Date;
  gender: string;
  address: Address;
  emergencyContact: EmergencyContact;
  status: 'Active' | 'Inactive' | 'Dropped' | 'Suspended';
  createdAt: Date;
  updatedAt: Date;
}

export interface Address {
  street: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
}

export interface EmergencyContact {
  name: string;
  relation: string;
  phone: string;
}