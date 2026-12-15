let a=10;
class Car{
    b;
    constructor()
    {
        console.log(a);
        this.b =20;
    }
}
let one = new Car();
let two = new Car();
one.abc=100;
console.log(one.abc);
console.log(two.abc);