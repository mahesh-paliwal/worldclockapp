
const clocks = document.querySelectorAll(".clock-card");

clocks.forEach((card) => {
    const clock = document.createElement("div");
    clock.className = "analog-clock";

    clock.innerHTML = `
        <div class="number n12">12</div>
        <div class="number n3">3</div>
        <div class="number n6">6</div>
        <div class="number n9">9</div>

        <div class="hand hour-hand"></div>
        <div class="hand minute-hand"></div>
        <div class="hand second-hand"></div>
        <div class="clock-center"></div>
    `;

    card.insertBefore(clock, card.querySelector(".date"));
});

function updateClocks() {
    const now = new Date();

    clocks.forEach((card) => {
        const timeZone = card.dataset.zone;

        const parts = new Intl.DateTimeFormat("en-US", {
            timeZone,
            hour: "numeric",
            minute: "numeric",
            second: "numeric",
            hourCycle: "h23"
        }).formatToParts(now);

        const getValue = (type) =>
            Number(parts.find(part => part.type === type).value);

        const hour = getValue("hour");
        const minute = getValue("minute");
        const second = getValue("second");

        const hourAngle = (hour % 12) * 30 + minute * 0.5;
        const minuteAngle = minute * 6 + second * 0.1;
        const secondAngle = second * 6;

        card.querySelector(".hour-hand").style.transform =
            `rotate(${hourAngle}deg)`;

        card.querySelector(".minute-hand").style.transform =
            `rotate(${minuteAngle}deg)`;

        card.querySelector(".second-hand").style.transform =
            `rotate(${secondAngle}deg)`;

        card.querySelector(".time").textContent =
            new Intl.DateTimeFormat("en-GB", {
                timeZone,
                hour: "2-digit",
                minute: "2-digit",
                second: "2-digit",
                hour12: false
            }).format(now);

        card.querySelector(".date").textContent =
            new Intl.DateTimeFormat("en-US", {
                timeZone,
                weekday: "long",
                day: "numeric",
                month: "short",
                year: "numeric"
            }).format(now);
    });
}

updateClocks();
setInterval(updateClocks, 1000);
