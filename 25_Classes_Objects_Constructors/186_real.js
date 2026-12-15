class Student{
    static className = "PW";

    constructor(name, age){
        this.name = name;
        this.age = age;
    }

    static display() {
        console.log(`Class Name: ${Student.className} Name: ${this.name} Age: ${this.age}`);
    }

    nsf()
    {
        console.log(`Class Name: ${Student.className} Name: ${this.name} Age: ${this.age}`);
    }
}

const student1 = new Student("Pramod", 30);
student1.nsf();

//student1.display(); // This will throw an error because display is a static method and cannot be called on an instance.
Student.display();
