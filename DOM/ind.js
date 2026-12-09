
let keys = new Set();
document.addEventListener("keydown", (e) => {
    keys.add(e.key);
    if (keys.size === 2) {
        console.log("2 keys pressed at the same time");
    }
});
document.addEventListener("keyup", (e) => {
    keys.delete(e.key);
});