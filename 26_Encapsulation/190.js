class ICICI {
    #balance;
    constructor(balance) {
        this.#balance = balance;
    }
    getBalance() {
        return this.#balance;
    }
    setBalance(balance ,cashier ) {
        // In a real-world scenario, you might want to add validation or logging here
        if(cashier === "authorized") {
        this.#balance = balance;
    }else
    {
        console.log("Unauthorized access to set balance");
    }
}
}
let mahi = new ICICI(1000);
console.log(mahi.getBalance());
mahi.setBalance(2000,"authorized");
console.log(mahi.getBalance());
mahi.setBalance(3000,"unauthorized");
console.log(mahi.getBalance()); 