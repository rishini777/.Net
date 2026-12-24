"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
const LogMethod_1 = require("../decorators/LogMethod");
// Default export for EmployeeService
class EmployeeService {
    constructor() {
        this.employees = [];
        this.departments = [];
    }
    addDepartment(department) {
        this.departments.push(department);
        console.log(`[SERVICE] Added Department: ${department.getDetails()}`);
    }
    addEmployee(employee) {
        this.employees.push(employee);
        console.log(`[SERVICE] Added Employee: ${employee.name} (ID: ${employee.employeeId})`);
    }
    updateSalary(employeeId, newSalary) {
        const emp = this.employees.find((e) => e.employeeId === employeeId);
        if (!emp) {
            console.log(`[SERVICE] Employee ID ${employeeId} not found.`);
            return false;
        }
        emp.salary = newSalary;
        console.log(`[SERVICE] Updated salary for ${emp.name} to ₹${newSalary}`);
        return true;
    }
    listEmployees() {
        console.log("\n--- Employee Directory ---");
        this.employees.forEach((emp) => {
            console.log(`  ${emp.getSummary()}`);
        });
    }
    getDepartmentCount() {
        return this.departments.length;
    }
    getEmployeeCount() {
        return this.employees.length;
    }
}
exports.default = EmployeeService;
__decorate([
    LogMethod_1.LogMethod
], EmployeeService.prototype, "addEmployee", null);
__decorate([
    LogMethod_1.LogMethod
], EmployeeService.prototype, "updateSalary", null);
