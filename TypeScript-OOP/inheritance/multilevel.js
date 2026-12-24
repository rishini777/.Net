"use strict";
class Demo {
    title;
    constructor(title) {
        this.title = title;
    }
    display() {
        console.log(`Demo Class - Title: ${this.title}`);
    }
}
class Test extends Demo {
    constructor(title) {
        super(title);
    }
    testMethod() {
        console.log(`Test Class - Running testMethod() for: ${this.title}`);
    }
}
class Project extends Test {
    constructor(title) {
        super(title);
    }
    projectProperties() {
        console.log(`Project Class - Showing projectProperties() for: ${this.title}`);
    }
}
// Create object of submost class and invoke all inherited + own methods
const projectObj = new Project("HCL Training Project");
projectObj.display();
projectObj.testMethod();
projectObj.projectProperties();
