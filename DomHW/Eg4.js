// 1. Select the product container.
// 2. Read its `data-category` attribute using `getAttribute()`.
// 3. Select the image and read its `src` attribute.
// 4. Read the image's `alt` attribute.
// 5. Select the price paragraph and read its `data-price` attribute.
// 6. Change the image's `alt` attribute to `"Premium Gaming Laptop"` using `setAttribute()`.
// 7. Change the `data-price` attribute to `"85000"` using `setAttribute()`.
// 8. Change the product container's `data-category` attribute to `"computers"`.
// 9. Read the updated attributes using `getAttribute()` and print them in the console.


let product = document.querySelector('.product');//1
product.getAttribute('data-category');//2
let img = document.querySelector('#productImage');//3
img.getAttribute('alt');//4
let price = document.querySelector('#price');
price.getAttribute('data-price');
img.setAttribute('alt','Preminum Gaming laptop');
price.setAttribute('data-price','85000')
product.setAttribute('data-category','Computers');
console.log(img.getAttribute('alt'));
console.log(price.getAttribute('data-price'));
console.log(product.getAttribute('data-category'));












