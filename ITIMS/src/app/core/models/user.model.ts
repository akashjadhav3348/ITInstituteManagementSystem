export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  roles: string[];
  isEmailVerified: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface UserProfile {
  id: string;
  userId: string;
  phone: string;
  address: Address;
  profileImage: string;
  emergencyContact: EmergencyContact;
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