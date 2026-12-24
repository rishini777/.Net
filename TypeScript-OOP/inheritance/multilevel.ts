class Demo {
    title: string;

    constructor(title: string) {
        this.title = title;
    }

    display(): void {
        console.log(`Demo Class - Title: ${this.title}`);
    }
}

class Test extends Demo {
    constructor(title: string) {
        super(title);
    }

    testMethod(): void {
        console.log(`Test Class - Running testMethod() for: ${this.title}`);
    }
}

class Project extends Test {
    constructor(title: string) {
        super(title);
    }

    projectProperties(): void {
        console.log(`Project Class - Showing projectProperties() for: ${this.title}`);
    }
}

// Create object of submost class and invoke all inherited + own methods
const projectObj = new Project("HCL Training Project");
projectObj.display();
projectObj.testMethod();
projectObj.projectProperties();