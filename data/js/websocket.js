
let socket;

function connectWebSocket() {
    socket = new WebSocket("ws://" + location.hostname + ":81/");

    socket.onopen = () => {
        document.getElementById("connection").textContent = "CONNECTED";
        document.getElementById("connection").style.color = "#00d4a6";
        document.getElementById("link").textContent = "ONLINE";
    };

    socket.onclose = () => {
        document.getElementById("connection").textContent = "DISCONNECTED";
        document.getElementById("connection").style.color = "#ff6262";
        document.getElementById("link").textContent = "OFFLINE";
        setTimeout(connectWebSocket, 2000);
    };

    socket.onmessage = (event) => {
        console.log("ESP32:", event.data);
    };
}

function sendJoystick(side, x, y) {
    if (socket && socket.readyState === WebSocket.OPEN) {
        socket.send(`${side},${x},${y}`);
    }
}

connectWebSocket();
