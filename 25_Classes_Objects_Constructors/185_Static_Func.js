class TestRunner {
    static totalTests = 0;
    static passedTests = 0;
    constructor(name ,passed) {
        this.name = name;
        TestRunner.totalTests++;    
    if (passed) {
        TestRunner.passedTests++;
    }
}
 static displayStats() {
    console.log(`Total Tests: ${TestRunner.totalTests}`);
    console.log(`Passed Tests: ${TestRunner.passedTests}`);
}
}

TestRunner.displayStats(); // Output: Total Tests: 0, Passed Tests: 0

let test1 = new TestRunner("Test 1", true);
let test2 = new TestRunner("Test 2", false);
let test3 = new TestRunner("Test 3", true);

TestRunner.displayStats(); // Output: Total Tests: 3, Passed Tests: 2