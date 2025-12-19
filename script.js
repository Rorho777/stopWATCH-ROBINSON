// 1️⃣ Variables to track time
let hours = 0;
let minutes = 0;
let seconds = 0;

// 2️⃣ Interval ID
let timer = null;

// 3️⃣ Reference to the display
const display = document.querySelector('.display');

// 4️⃣ Start button
document.getElementById('start').addEventListener('click', function() {
    if (timer !== null) return; // prevent multiple intervals

    timer = setInterval(function() {
        seconds++;

        if (seconds === 60) {
            seconds = 0;
            minutes++;
        }

        if (minutes === 60) {
            minutes = 0;
            hours++;
        }

        // Display format with leading zeros
        let hrs = hours < 10 ? '0' + hours : hours;
        let mins = minutes < 10 ? '0' + minutes : minutes;
        let secs = seconds < 10 ? '0' + seconds : seconds;

        display.textContent = `${hrs} : ${mins} : ${secs}`;
    }, 1000);
});

// 5️⃣ Stop button
document.getElementById('stop').addEventListener('click', function() {
    clearInterval(timer);
    timer = null;
});

// 6️⃣ Reset button
document.getElementById('reset').addEventListener('click', function() {
    clearInterval(timer);
    timer = null;
    hours = 0;
    minutes = 0;
    seconds = 0;
    display.textContent = '00 : 00 : 00';
});
