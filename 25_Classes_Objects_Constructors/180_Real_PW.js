class TestCase {
    constructor() {
        this.name = "";
        this.description = "";
    }
    displayDetails() {
        console.log(`Test Case Name: ${this.name}`);
        console.log(`Description: ${this.description}`);
    }
}
const testCase1 = new TestCase();
testCase1.name = "Login Test";
testCase1.description = "Verify that the user can log in with valid credentials.";
testCase1.displayDetails();
