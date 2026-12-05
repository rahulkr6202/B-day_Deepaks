/* ==================================
   DEEPAK BIRTHDAY WEBSITE
   Created by Rahul
================================== */


/* ==================================
   1. FLOATING EMOJIS
================================== */

const emojiContainer =
document.getElementById("floating-elements");

const emojis = [
    "🎈",
    "❤️",
    "💖",
    "🎉",
    "🥳",
    "✨",
    "🫂",
    "🎂",
    "🎁",
    "🤝",
    "💫"
];

function createFloatingEmoji() {

    const emoji = document.createElement("span");

    emoji.classList.add("float-item");

    emoji.innerText =
    emojis[Math.floor(Math.random() * emojis.length)];

    emoji.style.left =
    Math.random() * 100 + "%";

    emoji.style.fontSize =
    (20 + Math.random() * 20) + "px";

    const duration =
    8 + Math.random() * 10;

    emoji.style.animationDuration =
    duration + "s";

    emojiContainer.appendChild(emoji);

    setTimeout(() => {

        emoji.remove();

    }, duration * 1000);

}


// Continuously generate emojis

setInterval(createFloatingEmoji, 600);



/* ==================================
   2. GIFT OPENING FUNCTION
================================== */

const giftButton =
document.getElementById("openGift");

const giftEmoji =
document.getElementById("giftEmoji");

const giftInstruction =
document.getElementById("giftInstruction");

const surpriseMessage =
document.getElementById("surpriseMessage");


let isGiftOpened = false;


giftButton.addEventListener("click", function () {

    // Prevent repeated clicks

    if (isGiftOpened) {

        return;

    }

    isGiftOpened = true;


    // Start gift animation

    giftButton.classList.add("opening");


    // Change gift emoji

    giftEmoji.innerText = "💝";


    // Hide instruction

    giftInstruction.style.display = "none";


    // Reveal surprise message

    setTimeout(function () {

        giftButton.style.display = "none";


        // Show message

        surpriseMessage.hidden = false;

        surpriseMessage.classList.add("show");


        // Start celebration

        startConfetti();


        // Scroll towards message

        surpriseMessage.scrollIntoView({

            behavior: "smooth",

            block: "center"

        });


    }, 800);

});



/* ==================================
   3. CONFETTI CELEBRATION
================================== */

function startConfetti() {

    const canvas =
    document.getElementById("confetti");

    const ctx =
    canvas.getContext("2d");


    canvas.width = window.innerWidth;

    canvas.height = window.innerHeight;


    let particles = [];


    const colors = [

        "#f2c879",

        "#f19bb5",

        "#ffffff",

        "#b8a4ed",

        "#ff6b81"

    ];


    for (let i = 0; i < 180; i++) {

        particles.push({

            x: Math.random() * canvas.width,

            y: -Math.random() * canvas.height,

            size: Math.random() * 8 + 3,

            speed: Math.random() * 5 + 2,

            rotation: Math.random() * 360,

            color: colors[
                Math.floor(Math.random() * colors.length)
            ]

        });

    }


    let frame = 0;


    function animateConfetti() {

        ctx.clearRect(
            0,
            0,
            canvas.width,
            canvas.height
        );


        particles.forEach(p => {

            p.y += p.speed;

            p.rotation += 4;


            ctx.save();


            ctx.translate(p.x, p.y);


            ctx.rotate(
                p.rotation * Math.PI / 180
            );


            ctx.fillStyle = p.color;


            ctx.fillRect(
                0,
                0,
                p.size,
                p.size * 0.7
            );


            ctx.restore();


        });


        frame++;


        if (frame < 180) {

            requestAnimationFrame(animateConfetti);

        } else {

            ctx.clearRect(
                0,
                0,
                canvas.width,
                canvas.height
            );

        }

    }


    animateConfetti();

}



/* ==================================
   4. RESIZE CANVAS
================================== */

window.addEventListener("resize", function () {

    const canvas =
    document.getElementById("confetti");

    canvas.width = window.innerWidth;

    canvas.height = window.innerHeight;

});



/* ==================================
   WEBSITE LOADED
================================== */

console.log(
    "Happy Birthday Deepak! Website created by Rahul ❤️"
);