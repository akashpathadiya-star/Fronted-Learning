function BankAccount(name, accountNumber, balance) {

    this.name=name;
    this.accountNumber=accountNumber;
    this.balance=balance;


    this.deposite=function(amount){
        this.balance+=amount
    }
    this.withdraw=function(amount){
        this.balance-=amount
    }
    this.displayBalance=function(){
        console.log(`balance of ${this.name} is ${this.balance}`);
    }
//let acc1 = new BankAccount("Berlin",'11243423',100);
}


// Create three bank account instances


// Perform deposit and withdrawal operations


// Display account details