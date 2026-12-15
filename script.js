
const clocks = document.querySelectorAll(".clock-card");

function updateClocks() {
    const now = new Date();

    clocks.forEach((card) => {
        const timeZone = card.dataset.zone;

        const timeElement = card.querySelector(".time");
        const dateElement = card.querySelector(".date");

        timeElement.textContent = new Intl.DateTimeFormat("en-GB", {
            timeZone: timeZone,
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hour12: false
        }).format(now);

        dateElement.textContent = new Intl.DateTimeFormat("en-US", {
            timeZone: timeZone,
            weekday: "long",
            day: "numeric",
            month: "short",
            year: "numeric"
        }).format(now);
    });
}

updateClocks();

setInterval(updateClocks, 1000);
