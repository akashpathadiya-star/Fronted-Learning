function Product(name, price, category) {
    this.name=name;
    this.price=price;
    this.category=category;
}


    Product.prototype.displayProduct=function(){
        console.log("price of ",this.price , "for product with name",this.name);

    }
    factory.prototype.introduce = function() {
    console.log(this.name);
};
    Product.prototype.applydiscoun=function(discountP){
        this.price-=((this.price*discountP)/100);
    }
    let obj1 = new Product("Pine",100,"Coldrink");
    obj1.displayProduct();
    obj1.applydiscoun(10);

// Create three product instances


// Display product details


// Apply discounts


// Display updated product details