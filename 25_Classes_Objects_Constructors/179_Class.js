class Car
{
    constructor( name,  year) { 
        this.name = name;
        this.year = year;
    }
    printDetails()
    {
        console.log(`Car Name: ${this.name}`);
        console.log(`Car Year: ${this.year}`);
    }
}
let myCar = new Car("Ford", 2014);
myCar.printDetails();