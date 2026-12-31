
const startButton = document.getElementById("startButton");

let countdownInterval;

startButton.addEventListener("click", function () {

    const eventName = document.getElementById("eventName").value;
    const eventDate = document.getElementById("eventDate").value;
    const message = document.getElementById("message");

    const targetDate = new Date(eventDate).getTime();

    if (!eventName.trim() || !eventDate) {
        message.textContent = "Заполни название и дату события.";
        return;
    }

    if (targetDate <= Date.now()) {
        message.textContent = "Выбери дату в будущем.";
        return;
    }

    clearInterval(countdownInterval);

    message.textContent = "Отсчёт до события: " + eventName;

    function updateCountdown() {

        const now = Date.now();
        const difference = targetDate - now;

        if (difference <= 0) {
            clearInterval(countdownInterval);

            document.getElementById("days").textContent = "00";
            document.getElementById("hours").textContent = "00";
            document.getElementById("minutes").textContent = "00";

            message.textContent = "Наступил твой особенный момент!";
            return;
        }

        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((difference / (1000 * 60)) % 60);

        document.getElementById("days").textContent =
            String(days).padStart(2, "0");

        document.getElementById("hours").textContent =
            String(hours).padStart(2, "0");

        document.getElementById("minutes").textContent =
            String(minutes).padStart(2, "0");
    }

    updateCountdown();

    countdownInterval = setInterval(updateCountdown, 1000);

});
