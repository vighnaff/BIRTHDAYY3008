const text =
"The Day You Were Born, The World Gained A Beautiful Soul 🌸❤️";

let i = 0;

function typeWriter(){

    if(i < text.length){

        document.getElementById("typing").innerHTML += text.charAt(i);

        i++;

        setTimeout(typeWriter,50);
    }
}

typeWriter();

const photos = [
    "lav00.png",
    "lav01.png",
    "lav02.png",
    "lav03.png",
    "lav04.png",
    "lav05.png",
    "lav06.png"
];

let current = 0;

const startBtn = document.getElementById("startBtn");
const music = document.getElementById("music");
const photo = document.getElementById("photo");
const memoryCard = document.getElementById("memoryCard");
const gallery = document.getElementById("gallery");
const letter = document.getElementById("letter");
const countdown = document.getElementById("countdown");
const countText = document.getElementById("countText");

// Start surprise
startBtn.addEventListener("click", () => {

    document.getElementById("welcome").style.display = "none";
    countdown.classList.remove("hidden");

    // Start music immediately from the user's button click.
    // This avoids the common browser autoplay restriction caused by
    // trying to start audio inside setInterval/setTimeout later.
    music.play().catch(() => {
        // If the browser still blocks it, the rest of the surprise continues normally.
        console.log("Music autoplay was blocked by the browser.");
    });

    let count = 3;

    const interval = setInterval(() => {

        countText.innerHTML = count;

        count--;

        if(count < 0){

            clearInterval(interval);

            countdown.style.display = "none";
            gallery.classList.remove("hidden");

        }

    },1000);

});

// Unlock the current memory
memoryCard.addEventListener("click", () => {

    memoryCard.style.display = "none";

    photo.src = photos[current];
    photo.style.display = "block";

    // Restart animation
    photo.classList.remove("fade-in");
    void photo.offsetWidth;
    photo.classList.add("fade-in");

});

// Next memory
document.getElementById("nextBtn").addEventListener("click", () => {

    current++;

    if(current < photos.length){

        photo.style.display = "none";
        memoryCard.style.display = "block";
        photo.src = photos[current];

    } else {

        gallery.style.display = "none";
        letter.classList.remove("hidden");

        confetti({
            particleCount: 300,
            spread: 180
        });

    }

});

// Previous memory
document.getElementById("backBtn").addEventListener("click", () => {

    if(current > 0){

        current--;

        photo.src = photos[current];
        photo.style.display = "block";
        memoryCard.style.display = "none";

        photo.classList.remove("fade-in");
        void photo.offsetWidth;
        photo.classList.add("fade-in");

    }

});

// Birthday confetti
setInterval(() => {
    confetti({
        particleCount: 5,
        spread: 50,
        origin: { y: 0 }
    });
}, 2000);
