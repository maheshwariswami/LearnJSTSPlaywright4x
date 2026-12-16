class Father {

    eat() {
        console.log("Father is eating");
    }
}
class Son extends Father {
    play() {
        console.log("Son is playing");
    }
}
let son1 = new Son();
son1.eat();
son1.play();

let father1 = new Father();
father1.eat();

