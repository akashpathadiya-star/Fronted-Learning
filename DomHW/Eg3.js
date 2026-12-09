
// 1. Select the image element.
// 2. Read its `src` attribute using `getAttribute()` and print it in the console.
// 3. Read its `alt` attribute and print it in the console.
// 4. Read the `data-price` attribute and display its value inside the output paragraph.
// 5. Change the image's `alt` attribute to `"Premium Running Shoes"` using `setAttribute()`.
// 6. Change the `data-price` attribute to `"3999"` using `setAttribute()`.
// 7. Read both updated attributes using `getAttribute()` and print them in the console.
// 8. add one more class to your image with name ‘img1’; 

let img = document.querySelector("#productImage");
console.log(img.getAttribute("src"));
console.log(img.getAttribute("alt"));

let price = img.getAttribute("data-price");
document.querySelector("#output").textContent = price;
img.setAttribute("alt", "Premium partyWears");


img.setAttribute("data-price", "9999");


console.log(img.getAttribute("alt"));
console.log(img.getAttribute("data-price"));


img.classList.add("img1");