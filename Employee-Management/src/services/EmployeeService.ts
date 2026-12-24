import Employee from "../models/Employee";
import { Department } from "../models/Department";
import { LogMethod } from "../decorators/LogMethod";

// Default export for EmployeeService
export default class EmployeeService {
  private employees: Employee[] = [];
  private departments: Department[] = [];

  public addDepartment(department: Department): void {
    this.departments.push(department);
    console.log(`[SERVICE] Added Department: ${department.getDetails()}`);
  }

  @LogMethod
  public addEmployee(employee: Employee): void {
    this.employees.push(employee);
    console.log(`[SERVICE] Added Employee: ${employee.name} (ID: ${employee.employeeId})`);
  }

  @LogMethod
  public updateSalary(employeeId: number, newSalary: number): boolean {
    const emp = this.employees.find((e) => e.employeeId === employeeId);
    if (!emp) {
      console.log(`[SERVICE] Employee ID ${employeeId} not found.`);
      return false;
    }
    emp.salary = newSalary;
    console.log(`[SERVICE] Updated salary for ${emp.name} to ₹${newSalary}`);
    return true;
  }

  public listEmployees(): void {
    console.log("\n--- Employee Directory ---");
    this.employees.forEach((emp) => {
      console.log(`  ${emp.getSummary()}`);
    });
  }

  public getDepartmentCount(): number {
    return this.departments.length;
  }

  public getEmployeeCount(): number {
    return this.employees.length;
  }
}