class Person
{
    #name;
    #age;
    #roleNumber;
    #phoneNumber;
    address;

    constructor(name, age, roleNumber, phoneNumber, address)
    {
        this.#name = name;
        this.#age = age;
        this.#roleNumber = roleNumber;
        this.#phoneNumber = phoneNumber;
        this.address = address;
    }
    eat(){}
    sleep(){}
    printDetails()
    {
        console.log(`Name: ${this.#name}`);
        console.log(`Age: ${this.#age}`);
        console.log(`Role Number: ${this.#roleNumber}`);
        console.log(`Phone Number: ${this.#phoneNumber}`);
        console.log(`Address: ${this.address}`);
    }
}

const person1 = new Person("John", 30, "12345", "555-1234", "456 Oak Ave, Townsville");
person1.printDetails();

const person2 = new Person("Jane", 25, "67890", "555-5678", "123 Main St, Cityville");
person2.printDetails();
