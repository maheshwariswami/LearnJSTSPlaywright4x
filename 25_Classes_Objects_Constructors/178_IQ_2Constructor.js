class Bad
{
    constructor()
    {
        console.log("Bad Constructor");
    }
    constructor(name)
    {
        console.log("Bad Constructor with name: "+name);
    }
}
//SyntaxError: A class may only have one constructor
const bad = new Bad("Pramod");
