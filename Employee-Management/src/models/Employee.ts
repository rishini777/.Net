import { LogClass } from "../decorators/LogClass";
import { Required } from "../decorators/Required";

// Type Alias & Union Type
export type EmploymentStatus = "Active" | "On Leave" | "Resigned";

// Interface with Optional Property
export interface EmployeeProfile {
  employeeId: number;
  name: string;
  email: string;
  salary: number;
  isFullTime: boolean;
  departmentName: string;
  status: EmploymentStatus;
  phone?: string; // Optional property
}

// Class Decorator applied to Employee
@LogClass
export class Employee implements EmployeeProfile {
  @Required
  public employeeId!: number;

  @Required
  public name!: string;

  @Required
  public email!: string;

  public salary: number;
  public isFullTime: boolean;
  public departmentName: string;
  public status: EmploymentStatus;
  public phone?: string;

  constructor(
    employeeId: number,
    name: string,
    email: string,
    salary: number,
    isFullTime: boolean,
    departmentName: string,
    status: EmploymentStatus = "Active",
    phone?: string
  ) {
    this.employeeId = employeeId;
    this.name = name;
    this.email = email;
    this.salary = salary;
    this.isFullTime = isFullTime;
    this.departmentName = departmentName;
    this.status = status;
    this.phone = phone;
  }

  public getSummary(): string {
    return `ID: ${this.employeeId} | Name: ${this.name} | Email: ${this.email} | Dept: ${this.departmentName} | Salary: ₹${this.salary} | FullTime: ${this.isFullTime} | Status: ${this.status}`;
  }
}

// Default export
export default Employee;