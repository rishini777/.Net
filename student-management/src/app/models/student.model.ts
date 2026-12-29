export interface Student {
  id: number;
  name: string;
  rollNumber: string;
  department: 'CSE' | 'ECE' | 'IT';
  email: string;
  phone: string;
  year: string;
  cgpa: number;
  imageUrl: string;
  skills: string[];
  bio: string;
}