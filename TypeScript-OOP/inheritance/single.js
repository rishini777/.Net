class Demo {
    title;
    constructor(title) {
        this.title = title;
    }
    display() {
        console.log(`Title from Demo class: ${this.title}`);
    }
}
class Test extends Demo {
    constructor(title) {
        super(title);
    }
    testMethod() {
        console.log(`Executing testMethod() in Test class for: ${this.title}`);
    }
}
// Create object and invoke methods
const testObj = new Test("Single Inheritance Demo");
testObj.display();
testObj.testMethod();
export {};
