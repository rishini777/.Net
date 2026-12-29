import { Injectable } from '@angular/core';
import { Student } from '../models/student.model';

@Injectable({
  providedIn: 'root'
})
export class StudentService {
  private readonly students: Student[] = [
    {
      id: 101,
      name: 'Tummuru Rishini',
      rollNumber: '22CSE101',
      department: 'CSE',
      email: 'rishini@college.edu',
      phone: '+91 98765 43210',
      year: '4th Year',
      cgpa: 9.2,
      imageUrl: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Rishini',
      skills: ['Angular', 'TypeScript', 'C#', '.NET', 'SQL'],
      bio: 'Final-year Computer Science student passionate about full-stack web development and AI engineering.'
    },
    {
      id: 102,
      name: 'Anitha Reddy',
      rollNumber: '22CSE102',
      department: 'CSE',
      email: 'anitha@college.edu',
      phone: '+91 98765 43211',
      year: '4th Year',
      cgpa: 8.9,
      imageUrl: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Anitha',
      skills: ['Java', 'Spring Boot', 'React', 'MySQL'],
      bio: 'Enjoys building scalable backend APIs and participating in national coding hackathons.'
    },
    {
      id: 103,
      name: 'Karthik Varma',
      rollNumber: '22ECE103',
      department: 'ECE',
      email: 'karthik@college.edu',
      phone: '+91 98765 43212',
      year: '3rd Year',
      cgpa: 8.5,
      imageUrl: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Karthik',
      skills: ['Embedded C', 'IoT', 'VLSI', 'MATLAB'],
      bio: 'Electronics enthusiast focusing on smart sensor networks and embedded automation.'
    },
    {
      id: 104,
      name: 'Priya Sharma',
      rollNumber: '22ECE104',
      department: 'ECE',
      email: 'priya@college.edu',
      phone: '+91 98765 43213',
      year: '4th Year',
      cgpa: 9.0,
      imageUrl: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Priya',
      skills: ['Signal Processing', 'Python', 'Verilog', 'Arduino'],
      bio: 'Researches wireless communication systems and digital signal processing.'
    },
    {
      id: 105,
      name: 'Sai Kiran',
      rollNumber: '22IT105',
      department: 'IT',
      email: 'saikiran@college.edu',
      phone: '+91 98765 43214',
      year: '3rd Year',
      cgpa: 8.4,
      imageUrl: 'https://api.dicebear.com/9.x/avataaars/svg?seed=SaiKiran',
      skills: ['HTML/CSS', 'JavaScript', 'Node.js', 'MongoDB'],
      bio: 'Focused on modern web UI design, cloud deployments, and RESTful web services.'
    },
    {
      id: 106,
      name: 'Divya Lakshmi',
      rollNumber: '22IT106',
      department: 'IT',
      email: 'divya@college.edu',
      phone: '+91 98765 43215',
      year: '4th Year',
      cgpa: 8.8,
      imageUrl: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Divya',
      skills: ['Python', 'Data Analytics', 'Power BI', 'SQL'],
      bio: 'Passionate about turning raw data into meaningful dashboards and insights.'
    }
  ];

  getAllStudents(): Student[] {
    return this.students;
  }

  getStudentsByDepartment(department: string): Student[] {
    return this.students.filter(
      (s) => s.department.toLowerCase() === department.toLowerCase()
    );
  }

  getStudentById(id: number): Student | undefined {
    return this.students.find((s) => s.id === id);
  }
}