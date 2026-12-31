
let animationTimer = null;

function yes() {

    document.getElementById("letter").style.display = "block";

    document.getElementById("letter1").style.display = "none";

    document.getElementById("envelope").style.display = "none";

    document.querySelector(".open").style.display = "none";

    document.getElementById("buttons").style.display = "none";

    // Play birthday music

    let music = document.getElementById("birthdayMusic");

    music.volume = 1;
    music.currentTime = 0;

    music.play().catch(error => {
        console.log("Music could not play:", error);
    });

    // Start animations only once

    if (animationTimer === null) {
        animationTimer = setInterval(createAnimation, 350);
    }
}

function no() {

    document.getElementById("letter1").style.display = "block";

    document.getElementById("letter").style.display = "none";

}

function createAnimation() {

    let symbols = ["💗", "💕", "✨", "🎈", "🎊", "💖", "🌸"];

    let item = document.createElement("div");

    item.className = "heart";

    item.innerHTML = symbols[
        Math.floor(Math.random() * symbols.length)
    ];

    item.style.left = Math.random() * 95 + "vw";

    item.style.fontSize = (20 + Math.random() * 20) + "px";

    item.style.animationDuration = (3 + Math.random() * 3) + "s";

    document.getElementById("animations").appendChild(item);

    setTimeout(() => {
        item.remove();
    }, 6000);

}
