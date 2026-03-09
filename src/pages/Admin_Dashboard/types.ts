// types.ts
export type UserStatus = 'PENDING' | 'APPROVED' | 'REJECTED';
export type UserType = 'STUDENT' | 'ALUMNI' | 'FACULTY' | 'ADMIN';

export interface UserData {
  id: number;
  fullName: string;
  username: string;
  email: string;
  phone: string;
  department: string;
  year?: string;
  graduationYear?: number;
  company?: string;
  position?: string;
  userType: UserType;
  status: UserStatus;
  registrationDate: string;
}

export interface Event {
  id: number;
  eventName: string;
  eventDescription: string;
  date: string;
  time: string;
  venue: string;
  postedOn?: string;
}

export interface GalleryImage {
  id: number;
  title: string;
  description?: string;
  imageUrl: string;
  category: string;
  tags: string[];
  uploadedBy: string;
  uploadedAt: string;
}

export interface NewsArticle {
  id: number;
  title: string;
  content: string;
  category: string;
  author: string;
  imageUrl?: string;
  published: boolean;
  createdAt: string;
  updatedAt: string;
}