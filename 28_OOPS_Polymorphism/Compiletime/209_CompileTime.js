class A{

 

    add(a,b)
    {
        console.log(a+b);
    }
       add()
    {
        console.log("No parameters");
    }
}

let a = new A();
a.add(10,20);
a.add();
// In JS, the last defined method will override the previous ones. So, only the last add() method will be available.

//No parameters
//No parameters