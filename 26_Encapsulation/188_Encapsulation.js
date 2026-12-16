class Person {
    //hide the name property using a private field
    name;
    #child1;
    #child2;
    constructor(name,child1,child2) {
        this.name = name;
        this.#child1 = child1;
        this.#child2 = child2;
    }

    getChild(){
        return this.#child1 + " " + this.#child2;
    }

    setChild(child1,child2){
        this.#child1 = child1;
        this.#child2 = child2;
    }
}
let person1 = new Person("John","Mike","David");
console.log(person1.name);
console.log(person1.getChild());
person1.setChild("Sam","Tom");
console.log(person1.getChild());