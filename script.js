// 1. Grab the glass from the page
const glass = document.querySelector(".magnifying-glass")
const candies = document.querySelectorAll(".object");

// 2. Remember where the glass is (x and y)
let x = 0
let y = 0

// 3. When a key is pressed...
document.onkeydown = function (event) {
    // a. Ignore keys that aren't arrows
    if (!event.key.includes("Arrow")) return;

    // b. Update: Change x and y
    if (event.key === "ArrowUp") y -= 10;
    if (event.key === "ArrowDown") y += 10;
    if (event.key === "ArrowLeft") x -= 10;
    if (event.key === "ArrowRight") x += 10;

    // c. Limit: Don't let them leave the desk
    if (x < 0) x = 0;
    if (x > 600) x = 600;
    if (y < 0) y = 0;
    if (y > 300) y = 300;

    // d. Move: Put the glass at the new position
    glass.style.left = x - 10 + "px";
    glass.style.top = y - 10 + "px";

    // e. Check
    for (const candy of candies) {
        if (x === candy.offsetLeft && y === candy.offsetTop) {
            candy.classList.add("big");
        } else {
            candy.classList.remove("big");
        }

    //if (x === website.offsetLeft && y === website.offsetTop) {
        //website.classList.add("big");
    }

}