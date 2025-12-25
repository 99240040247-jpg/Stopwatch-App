let minutes = 0;
let seconds = 0;
let milliseconds = 0;
let timer = null;

const minDisplay = document.getElementById("minutes");
const secDisplay = document.getElementById("seconds");
const msDisplay = document.getElementById("milliseconds");

document.getElementById("start").addEventListener("click", startTimer);
document.getElementById("pause").addEventListener("click", pauseTimer);
document.getElementById("reset").addEventListener("click", resetTimer);

function startTimer() {
    if (timer !== null) return;

    timer = setInterval(() => {
        milliseconds++;

        if (milliseconds === 100) {
            milliseconds = 0;
            seconds++;
        }

        if (seconds === 60) {
            seconds = 0;
            minutes++;
        }

        displayTime();
    }, 10);
}

function pauseTimer() {
    clearInterval(timer);
    timer = null;
}

function resetTimer() {
    clearInterval(timer);
    timer = null;
    minutes = 0;
    seconds = 0;
    milliseconds = 0;
    displayTime();
}

function displayTime() {
    minDisplay.textContent = String(minutes).padStart(2, "0");
    secDisplay.textContent = String(seconds).padStart(2, "0");
    msDisplay.textContent = String(milliseconds).padStart(2, "0");
}
