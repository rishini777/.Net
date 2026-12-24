"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Department = void 0;
// Named export
class Department {
    constructor(deptId, deptName, location) {
        this.deptId = deptId;
        this.deptName = deptName;
        this.location = location;
    }
    getDetails() {
        return `${this.deptName} (ID: ${this.deptId})${this.location ? ` - ${this.location}` : ""}`;
    }
}
exports.Department = Department;
