// let box = document.querySelector("div");
// let isDragging = false;

// box.addEventListener("mousedown", () => {
//     isDragging = true;
// });

// document.addEventListener("mousemove", (e) => {
//     if (isDragging) {
//         box.style.left = e.clientX + "px";
//         box.style.top = e.clientY + "px";
//     }
// });

// document.addEventListener("mouseup", () => {
//     isDragging = false;
// });














// let box = document.querySelector("div");
// let isDragging = false;

// let offsetX = 0;
// let offsetY = 0;
// box.addEventListener("mousedown", (e) => {
//     isDragging = true;
//     let rect = box.getBoundingClientRect();
//     offsetX = e.clientX - rect.left;
//     offsetY = e.clientY - rect.top;
// });
// document.addEventListener("mousemove", (e) => {
//     if (isDragging) {
//         box.style.left = e.clientX - offsetX - 8 + "px";
//         box.style.top = e.clientY - offsetY - 8 + "px";
//     }
// });
// document.addEventListener("mouseup", () => {
//     isDragging = false;
// });