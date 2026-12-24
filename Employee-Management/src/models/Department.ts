// Interface
export interface DepartmentInfo {
  deptId: number;
  deptName: string;
  location?: string; // Optional property
}

// Named export
export class Department implements DepartmentInfo {
  public deptId: number;
  public deptName: string;
  public location?: string;

  constructor(deptId: number, deptName: string, location?: string) {
    this.deptId = deptId;
    this.deptName = deptName;
    this.location = location;
  }

  public getDetails(): string {
    return `${this.deptName} (ID: ${this.deptId})${this.location ? ` - ${this.location}` : ""}`;
  }
}