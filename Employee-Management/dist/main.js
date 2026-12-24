"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
// Mixing Default Imports and Named Imports from multiple modules
const Employee_1 = __importDefault(require("./models/Employee"));
const Department_1 = require("./models/Department");
const Manager_1 = require("./models/Manager");
const EmployeeService_1 = __importDefault(require("./services/EmployeeService"));
console.log("=== Employee Management Application (Day 9) ===\n");
// 1. Initialize Service
const service = new EmployeeService_1.default();
// 2. Create Departments (Object & Interface)
const engineeringDept = new Department_1.Department(10, "Engineering", "Hyderabad");
const hrDept = new Department_1.Department(20, "Human Resources"); // optional location omitted
service.addDepartment(engineeringDept);
service.addDepartment(hrDept);
// 3. Create Employees (Demonstrating Primitives, Union Types, Property Decorator @Required)
console.log("\n--- Creating Employees & Running @Required Validation ---");
const status = "Active";
const emp1 = new Employee_1.default(101, "Rishini", "rishini@company.com", 55000, true, engineeringDept.deptName, status, "9876543210");
const mgr1 = new Manager_1.Manager(201, "Anitha", "anitha@company.com", 95000, engineeringDept.deptName, 8, ["TypeScript", "Node.js", "Leadership"]);
// 4. Test @Required validation failure with empty values
console.log("\n--- Testing @Required Validation with Empty Values ---");
const invalidEmp = new Employee_1.default(0, "", "invalid@company.com", 30000, false, hrDept.deptName);
invalidEmp.email = ""; // triggers validation error message
// 5. Add Employees & Update Salary (Triggers @LogMethod decorator)
console.log("\n--- Service Operations (@LogMethod) ---");
service.addEmployee(emp1);
service.addEmployee(mgr1);
service.updateSalary(101, 62000);
// 6. Display Results
service.listEmployees();
console.log("\n--- Manager Details ---");
console.log(`  ${mgr1.getManagerInfo()}`);
console.log("\n--- Summary ---");
console.log(`Total Departments: ${service.getDepartmentCount()}`);
console.log(`Total Employees: ${service.getEmployeeCount()}`);
