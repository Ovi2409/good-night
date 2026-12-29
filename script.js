
const stars = document.getElementById("stars");
const fireflies = document.getElementById("fireflies");

// Create 100 stars
for (let i = 0; i < 100; i++) {

    const star = document.createElement("div");

    star.className = "star";

    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";

    star.style.animationDelay = Math.random() * 3 + "s";

    stars.appendChild(star);
}

// Create flying fireflies
for (let i = 0; i < 18; i++) {

    const fly = document.createElement("div");

    fly.className = "firefly";

    fly.style.left = Math.random() * 100 + "%";
    fly.style.top = Math.random() * 100 + "%";

    fly.style.animationDelay = Math.random() * 5 + "s";

    fireflies.appendChild(fly);
}

// Good night surprise
function showWish() {

    const message = document.getElementById("messageBox");
    const button = document.getElementById("wishButton");
    const heading = document.getElementById("heading");
    const subtitle = document.getElementById("subtitle");

    message.classList.add("show");

    button.style.display = "none";

    heading.innerText = "A Magical Night For You 🌙";

    subtitle.innerText =
        "Tonight, this little surprise is only for you. ❤️";
}
