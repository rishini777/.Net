"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Manager = void 0;
// Default import from Employee
const Employee_1 = __importDefault(require("./Employee"));
// Named export
class Manager extends Employee_1.default {
    constructor(employeeId, name, email, salary, departmentName, teamSize, skills, status = "Active") {
        super(employeeId, name, email, salary, true, departmentName, status);
        this.teamSize = teamSize;
        this.skills = skills;
    }
    getManagerInfo() {
        return `${this.getSummary()} | Team Size: ${this.teamSize} | Skills: ${this.skills.join(", ")}`;
    }
}
exports.Manager = Manager;
