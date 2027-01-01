
// ELEMENTS

const startSurprise = document.getElementById("startSurprise");

const openEnvelope = document.getElementById("openEnvelope");

const closeLetter = document.getElementById("closeLetter");

const letterContent = document.getElementById("letterContent");

const secretButton = document.getElementById("secretButton");

const secretMessage = document.getElementById("secretMessage");

const celebrateButton = document.getElementById("celebrateButton");

const fireworkArea = document.getElementById("fireworkArea");

// 1. OPEN SURPRISE BUTTON

startSurprise.addEventListener("click", () => {

    document.getElementById("envelope").scrollIntoView({
        behavior: "smooth"
    });

    createConfetti();

});

// 2. OPEN LETTER

openEnvelope.addEventListener("click", () => {

    letterContent.classList.add("show");

    openEnvelope.textContent = "Your Letter Is Opened ❤️";

    openEnvelope.disabled = true;

    letterContent.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

    createConfetti();

});

// CLOSE LETTER

closeLetter.addEventListener("click", () => {

    letterContent.classList.remove("show");

    openEnvelope.textContent = "💌 Open My Letter";

    openEnvelope.disabled = false;

});

// 3. SECRET MESSAGE

secretButton.addEventListener("click", () => {

    secretMessage.classList.toggle("show");

    if (secretMessage.classList.contains("show")) {

        secretButton.textContent = "Secret Revealed ❤️";

        createConfetti();

    } else {

        secretButton.textContent = "Reveal My Secret ✨";

    }

});

// 4. CONFETTI ANIMATION

function createConfetti() {

    const symbols = ["✨", "💛", "♡", "⭐", "🎉"];

    for (let i = 0; i < 55; i++) {

        const piece = document.createElement("span");

        piece.textContent =
            symbols[Math.floor(Math.random() * symbols.length)];

        piece.style.position = "fixed";

        piece.style.left = Math.random() * 100 + "vw";

        piece.style.top = "-30px";

        piece.style.fontSize = "20px";

        piece.style.zIndex = "9999";

        piece.style.pointerEvents = "none";

        document.body.appendChild(piece);

        const duration = 2000 + Math.random() * 2500;

        piece.animate(
            [
                {
                    transform: "translateY(0) rotate(0deg)",
                    opacity: 1
                },
                {
                    transform: "translateY(110vh) rotate(720deg)",
                    opacity: 0
                }
            ],
            {
                duration: duration,
                easing: "linear"
            }
        );

        setTimeout(() => {

            piece.remove();

        }, duration);

    }

}

// 5. FIREWORKS

function createFirework() {

    const firework = document.createElement("div");

    firework.classList.add("firework");

    firework.style.left = Math.random() * 85 + 5 + "%";

    firework.style.top = Math.random() * 65 + 10 + "%";

    fireworkArea.appendChild(firework);

    setTimeout(() => {

        firework.remove();

    }, 1600);

}

// 6. GRAND CELEBRATION

celebrateButton.addEventListener("click", () => {

    createConfetti();

    // Multiple fireworks

    for (let i = 0; i < 12; i++) {

        setTimeout(() => {

            createFirework();

        }, i * 250);

    }

    celebrateButton.textContent = "Happy New Year! 🎆";

    setTimeout(() => {

        celebrateButton.textContent = "Celebrate Again 🎉";

    }, 3000);

});

// 7. AUTOMATIC FIREWORKS WHEN FINALE OPENS

let finaleObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            for (let i = 0; i < 5; i++) {

                setTimeout(() => {

                    createFirework();

                }, i * 400);

            }

        }

    });

}, {
    threshold: 0.5
});

finaleObserver.observe(document.getElementById("final"));