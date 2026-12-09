// 1. Select the main heading and change its text to `"My Online Store"`.
// 2. Select all product elements using `querySelectorAll()`.
// 3. Find the total number of products.
// 4. Select the second product and read its `data-category` attribute.
// 5. Select the third product's price paragraph and read its `data-price` attribute.
// 6. Change the first product's class name to `"product featured"`.
// 7. Change the third product's `data-price` attribute to `"13500"`.
// 8. Select the heading of the second product and change its text to `"Wireless Mouse"`.
// 9. Insert the following HTML into the summary element using `innerHTML`:



let heading = document.getElementById("heading");
heading.textContent = "My Online Store";
let items = document.querySelectorAll('.product');
items.length 
items[1].getAttribute('data-category');
items[2].getAttribute('data-price');
items[0].setAttribute('class','product featured');
items[2].setAttribute('data-price','13500');
items[1].querySelector("h3").textContent = "Wireless Mouse";
let sum = document.querySelector('#summary');
sum.innerHTML= items.length;