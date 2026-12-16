class Car
{
    #engine;
    constructor(name, engine)
    {
        this.name = name;
        this.#engine = engine;
    } 
    
    setEngine(engine)
    {
        this.#engine = engine;
    }

    getEngine()
    {
        return this.#engine;
    }
}
let tesla = new Car("Tesla","Electric");
console.log(tesla.name);
console.log(tesla.getEngine());
tesla.setEngine("Hybrid");
console.log(tesla.getEngine());