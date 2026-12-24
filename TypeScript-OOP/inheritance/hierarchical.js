class Person {
    name;
    email;
    age;
    constructor(name, email, age) {
        this.name = name;
        this.email = email;
        this.age = age;
    }
    displayIdentity() {
        console.log(`Name: ${this.name} | Email: ${this.email} | Age: ${this.age}`);
    }
}
class Student extends Person {
    constructor(name, email, age) {
        super(name, email, age);
    }
    details() {
        console.log(`Student Details -> ${this.name} (${this.email}), Age: ${this.age}`);
    }
}
class Staff extends Person {
    constructor(name, email, age) {
        super(name, email, age);
    }
    teach() {
        console.log(`Staff ${this.name} is teaching a class.`);
    }
    evaluate() {
        console.log(`Staff ${this.name} is evaluating student assignments.`);
    }
}
class Principal extends Person {
    constructor(name, email, age) {
        super(name, email, age);
    }
    manageCollege() {
        console.log(`Principal ${this.name} is managing the college.`);
    }
}
// Create objects for all subclasses
const student = new Student("Rishini", "rishini@example.com", 21);
console.log("--- Student ---");
student.displayIdentity();
student.details();
const staff = new Staff("Anitha", "anitha@example.com", 35);
console.log("\n--- Staff ---");
staff.displayIdentity();
staff.teach();
staff.evaluate();
const principal = new Principal("Dr. Rao", "principal@example.com", 52);
console.log("\n--- Principal ---");
principal.displayIdentity();
principal.manageCollege();
export {};
