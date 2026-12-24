"use strict";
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
        console.log(`Person -> Name: ${this.name}, Email: ${this.email}, Age: ${this.age}`);
    }
}
class Student extends Person {
    course;
    constructor(name, email, age, course) {
        super(name, email, age);
        this.course = course;
    }
    displayIdentity() {
        console.log(`Student -> Name: ${this.name}, Course: ${this.course}, Email: ${this.email}, Age: ${this.age}`);
    }
}
class Staff extends Person {
    subject;
    constructor(name, email, age, subject) {
        super(name, email, age);
        this.subject = subject;
    }
    displayIdentity() {
        console.log(`Staff -> Name: ${this.name}, Subject: ${this.subject}, Email: ${this.email}, Age: ${this.age}`);
    }
}
// Runtime Polymorphism: parent reference pointing to child objects
const people = [
    new Person("General User", "user@example.com", 30),
    new Student("Rishini", "rishini@example.com", 21, "B.Tech CSE"),
    new Staff("Anitha", "anitha@example.com", 35, "TypeScript & OOP"),
];
people.forEach((person) => {
    person.displayIdentity();
});
