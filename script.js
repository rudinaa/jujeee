const gift = document.getElementById("gift");
const openBtn = document.getElementById("openBtn");
const letter = document.getElementById("letter");
const music = document.getElementById("music");
const musicBtn = document.getElementById("musicBtn");

let isPlaying = false;

function openGift() {
    letter.classList.add("show");

    music.play().then(() => {
        isPlaying = true;
        musicBtn.textContent = "♫";
    }).catch(() => {
        musicBtn.textContent = "♫";
    });

    openBtn.textContent = "Your gift is open ♡";

    letter.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}

openBtn.addEventListener("click", openGift);
gift.addEventListener("click", openGift);

musicBtn.addEventListener("click", () => {
    if (isPlaying) {
        music.pause();
        musicBtn.textContent = "♫";
        isPlaying = false;
    } else {
        music.play().then(() => {
            isPlaying = true;
            musicBtn.textContent = "Ⅱ";
        }).catch(() => {
            musicBtn.textContent = "♫";
        });
    }
});

const secretBtn = document.getElementById("secretBtn");
const secretMessage = document.getElementById("secretMessage");

secretBtn.addEventListener("click", () => {
    secretMessage.classList.toggle("show");

    secretBtn.textContent =
        secretMessage.classList.contains("show")
        ? "Hide Secret ♡"
        : "One More Thing... ♡";
});