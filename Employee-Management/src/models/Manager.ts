// Default import from Employee
import Employee, { EmploymentStatus } from "./Employee";

// Named export
export class Manager extends Employee {
  public teamSize: number;
  public skills: string[]; // Array type

  constructor(
    employeeId: number,
    name: string,
    email: string,
    salary: number,
    departmentName: string,
    teamSize: number,
    skills: string[],
    status: EmploymentStatus = "Active"
  ) {
    super(employeeId, name, email, salary, true, departmentName, status);
    this.teamSize = teamSize;
    this.skills = skills;
  }

  public getManagerInfo(): string {
    return `${this.getSummary()} | Team Size: ${this.teamSize} | Skills: ${this.skills.join(", ")}`;
  }
}