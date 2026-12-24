class Demo {
    title: string;

    constructor(title: string) {
        this.title = title;
    }

    display(): void {
        console.log(`Title from Demo class: ${this.title}`);
    }
}

class Test extends Demo {
    constructor(title: string) {
        super(title);
    }

    testMethod(): void {
        console.log(`Executing testMethod() in Test class for: ${this.title}`);
    }
}

// Create object and invoke methods
const testObj = new Test("Single Inheritance Demo");
testObj.display();
testObj.testMethod();
export {};