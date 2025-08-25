document.addEventListener("DOMContentLoaded", function () {
    const blueFlame = document.getElementById("blue-flame");
    const fireGif = document.getElementById("fire-gif");
    const mainContent = document.getElementById("main-content");
    const curseForm = document.getElementById("curse-form");
    const curseMessage = document.getElementById("curse-message");

    // Массив випадкових покарань
    const punishments = [
        "Your soul will fall into the depths of Hell for eternity.",
        "You shall experience the suffering you have caused others.",
        "You will suffer in Hell for all eternity.",
        "You shall be haunted by your own sins.",
        "You will become a demon in the eternal darkness."
    ];

    // Показуємо блакитне полум'я та GIF
    blueFlame.style.display = "block";
    fireGif.style.display = "block";

    // Сховати блакитне полум'я та GIF, показати контент через 2 секунди
    setTimeout(() => {
        blueFlame.style.display = "none";
        fireGif.style.display = "none";
        mainContent.classList.remove("hidden");
    }, 2000);

    // Обробка форми та показ випадкового покарання
    curseForm.addEventListener("submit", function (event) {
        event.preventDefault();
        const victimName = event.target.victim.value;

        // Вибір випадкового покарання
        const randomPunishment = punishments[Math.floor(Math.random() * punishments.length)];

        // Сховати форму та назву
        mainContent.style.display = "none";

        // Показати покарання англійською
    let punishment = "Punishment for " + victimName + ": " + randomPunishment;
    curseMessage.innerHTML = punishment;
    curseMessage.classList.remove("hidden");

        // Додати стилі, щоб покарання відображалося по центру
        curseMessage.style.display = "block";
    });
});
