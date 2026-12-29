import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Student } from '../../models/student.model';
import { StudentService } from '../../services/student';
import { StudentCard } from '../student-card/student-card';

@Component({
  selector: 'app-students',
  imports: [RouterLink, StudentCard],
  templateUrl: './students.html',
  styleUrl: './students.css'
})
export class Students implements OnInit {
  private route = inject(ActivatedRoute);
  private studentService = inject(StudentService);

  students: Student[] = [];
  selectedDepartment: string = 'All';

  ngOnInit(): void {
    this.route.queryParamMap.subscribe((params) => {
      const dept = params.get('department');
      if (dept) {
        this.selectedDepartment = dept.toUpperCase();
        this.students = this.studentService.getStudentsByDepartment(dept);
      } else {
        this.selectedDepartment = 'All';
        this.students = this.studentService.getAllStudents();
      }
    });
  }
}