const weddingDate = new Date("August 22, 2026 16:30:00").getTime();
const timerEl = document.getElementById("timer");

function updateTimer() {
    const now = new Date().getTime();
    const diff = weddingDate - now;
    if (diff <= 0) {
        timerEl.textContent = "Сегодня свадьба 🎉";
        return;
    }
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

    timerEl.textContent = `${days} дн ${hours} ч ${minutes} мин`;
}
setInterval(updateTimer, 1000);
updateTimer();

const form = document.getElementById("rsvp-form");
form.addEventListener("submit", function(e) {
    e.preventDefault();
    document.getElementById("rsvp-message").textContent = "Спасибо! Ваш ответ принят ❤️";
    form.reset();
});
