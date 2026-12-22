
function createJoystick(id, side) {
    const area = document.getElementById(id);
    const knob = area.querySelector(".knob");

    let active = false;
    let x = 0;
    let y = 0;

    function update(event) {
        const rect = area.getBoundingClientRect();
        const radius = (rect.width - knob.offsetWidth) / 2;

        let dx = event.clientX - (rect.left + rect.width / 2);
        let dy = event.clientY - (rect.top + rect.height / 2);

        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance > radius) {
            dx = dx / distance * radius;
            dy = dy / distance * radius;
        }

        x = Math.round(dx / radius * 100);
        y = Math.round(-dy / radius * 100);

        knob.style.left = `calc(50% + ${dx}px)`;
        knob.style.top = `calc(50% + ${dy}px)`;

        sendJoystick(side, x, y);

        if (side === "L") {
            document.getElementById("yaw").textContent = x;
            document.getElementById("throttle").textContent = y;
        } else {
            document.getElementById("roll").textContent = x;
            document.getElementById("pitch").textContent = y;
        }
    }

    function reset() {
        active = false;
        x = 0;
        y = 0;

        knob.style.left = "50%";
        knob.style.top = "50%";

        sendJoystick(side, 0, 0);

        if (side === "L") {
            document.getElementById("yaw").textContent = 0;
            document.getElementById("throttle").textContent = 0;
        } else {
            document.getElementById("roll").textContent = 0;
            document.getElementById("pitch").textContent = 0;
        }
    }

    area.addEventListener("pointerdown", (event) => {
        active = true;
        area.setPointerCapture(event.pointerId);
        update(event);
    });

    area.addEventListener("pointermove", (event) => {
        if (active) update(event);
    });

    area.addEventListener("pointerup", reset);
    area.addEventListener("pointercancel", reset);
}

createJoystick("left-stick", "L");
createJoystick("right-stick", "R");

document.getElementById("disarm").addEventListener("click", () => {
    // Reset hanya untuk simulasi kontrol.
    location.reload();
});
