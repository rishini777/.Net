class Person {
    name: string;
    email: string;
    age: number;

    constructor(name: string, email: string, age: number) {
        this.name = name;
        this.email = email;
        this.age = age;
    }

    displayIdentity(): void {
        console.log(`Person -> Name: ${this.name}, Email: ${this.email}, Age: ${this.age}`);
    }
}

class Student extends Person {
    course: string;

    constructor(name: string, email: string, age: number, course: string) {
        super(name, email, age);
        this.course = course;
    }

    override displayIdentity(): void {
        console.log(
            `Student -> Name: ${this.name}, Course: ${this.course}, Email: ${this.email}, Age: ${this.age}`
        );
    }
}

class Staff extends Person {
    subject: string;

    constructor(name: string, email: string, age: number, subject: string) {
        super(name, email, age);
        this.subject = subject;
    }

    override displayIdentity(): void {
        console.log(
            `Staff -> Name: ${this.name}, Subject: ${this.subject}, Email: ${this.email}, Age: ${this.age}`
        );
    }
}

// Runtime Polymorphism: parent reference pointing to child objects
const people: Person[] = [
    new Person("General User", "user@example.com", 30),
    new Student("Rishini", "rishini@example.com", 21, "B.Tech CSE"),
    new Staff("Anitha", "anitha@example.com", 35, "TypeScript & OOP"),
];

people.forEach((person) => {
    person.displayIdentity();
});