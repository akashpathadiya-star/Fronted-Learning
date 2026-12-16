class BankAccount {
    #balance
    constructor(name, initialBalance) {
        this.name=name;
        this.#balance=initialBalance
    }
    get balance() {
    return this.#balance;
}
    set balance(addAmount){
        if(addAmount >= 0 ){
            this.#balance=addAmount
        }
        else{
            console.log("Pls enter valid values");
        }
    }
    deposit(amount){
        if(amount > 0){
            this.#balance+=amount
        }
        else{
            console.log("Pls enter valid amount");
        }
    }
       withdraw(amount) {
        if (amount <= 0) {
            console.log("Invalid withdrawal amount");
        } else if (amount <= this.#balance) {
            this.#balance -= amount;
            console.log(`${amount} withdrawn successfully`);
        } else {
            console.log("Insufficient Balance");
        }
    }
}
let  account1 = new BankAccount("Rahul", 5000);
let account2 = new BankAccount("Amit", 10000);
account1.deposit(2000);
account1.withdraw(10000);



    // Create balance setter


    // Create deposit() method


    // Create withdraw() method




// Create two bank accounts


// Perform transactions


// Display updated balances