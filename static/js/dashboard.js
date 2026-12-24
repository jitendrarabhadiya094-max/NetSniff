console.log("NetSniff Professional Dashboard Loaded");

// DASHBOARD ELEMENTS
const statusElement = document.getElementById("status");
const packetsElement = document.getElementById("packets");
const protocolFilter = document.getElementById("protocol-filter");
const totalElement = document.getElementById("total-packets");
const tcpElement = document.getElementById("tcp-packets");
const udpElement = document.getElementById("udp-packets");
const icmpElement = document.getElementById("icmp-packets");

const startButton = document.getElementById("start-btn");
const stopButton = document.getElementById("stop-btn");
// PROTOCOL FILTER EVENT
protocolFilter.addEventListener("change", () => {
    updateDashboard();
});
// SYSTEM STATUS
statusElement.textContent = "DASHBOARD ONLINE";

// START MONITORING
startButton.addEventListener("click", async () => {
    try {
        const response = await fetch("/api/start", {
            method: "POST"
        });

        const result = await response.json();

        statusElement.textContent = result.message;
        updateDashboard();

    } catch (error) {
        statusElement.textContent = "START ERROR";
        console.error(error);
    }
});

// STOP MONITORING
stopButton.addEventListener("click", async () => {
    try {
        const response = await fetch("/api/stop", {
            method: "POST"
        });

        const result = await response.json();

        statusElement.textContent = result.message;

    } catch (error) {
        statusElement.textContent = "STOP ERROR";
        console.error(error);
    }
});

// FETCH LIVE PACKET DATA
async function updateDashboard() {
    try {
        const response = await fetch("/api/data");
        const data = await response.json();

        // UPDATE STATISTICS
        totalElement.textContent = data.stats.total;
        tcpElement.textContent = data.stats.TCP;
        udpElement.textContent = data.stats.UDP;
        icmpElement.textContent = data.stats.ICMP;

// FILTER PACKETS BY PROTOCOL
const selectedProtocol = protocolFilter.value;

const filteredPackets = data.packets.filter(packet => {
    if (selectedProtocol === "ALL") return true;

    if (selectedProtocol === "IPv4" || selectedProtocol === "IPv6") {
        return packet.ip_version === selectedProtocol;
    }

    return packet.protocol === selectedProtocol;
});
 // CLEAR OLD TABLE ROWS
        packetsElement.replaceChildren();

        if (filteredPackets.length === 0) {
            const row = document.createElement("tr");
            const cell = document.createElement("td");

            cell.colSpan = 5;
            cell.textContent = "Waiting for packets...";

            row.appendChild(cell);
            packetsElement.appendChild(row);

            return;
        }

        // ADD PACKETS TO TABLE
        filteredPackets.forEach((packet) => {
            const row = document.createElement("tr");

            const values = [
                packet.protocol,
                packet.source_ip,
                packet.destination_ip,
                packet.source_port,
                packet.destination_port
            ];

            values.forEach((value) => {
                const cell = document.createElement("td");
                cell.textContent = value;
                row.appendChild(cell);
            });

            packetsElement.appendChild(row);
        });

    } catch (error) {
        console.error("Dashboard API Error:", error);
    }
}

// UPDATE EVERY SECOND
updateDashboard();
setInterval(updateDashboard, 1000);

// MATRIX DIGITAL RAIN
const characters =
    "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZアイウエオカキクケコサシスセソ";

const fontSize = 16;

let drops = [];
let columns = 0;

function resizeCanvas() {
    const canvas = document.querySelector("#matrix");

    if (!canvas) {
        console.error("Matrix Canvas not found!");
        return;
    }

    const context = canvas.getContext("2d");

    const width = window.innerWidth;
    const height = window.innerHeight;
    const dpr = window.devicePixelRatio || 1;

    canvas.width = width * dpr;
    canvas.height = height * dpr;

    canvas.style.width = width + "px";
    canvas.style.height = height + "px";

    context.setTransform(dpr, 0, 0, dpr, 0, 0);

    columns = Math.ceil(width / fontSize);

    drops = Array.from(
        { length: columns },
        () => Math.random() * -50
    );
}

function drawMatrix() {
    const canvas = document.querySelector("#matrix");

    if (!canvas) return;

    const context = canvas.getContext("2d");

    context.fillStyle = "rgba(0, 0, 0, 0.08)";
    context.fillRect(0, 0, window.innerWidth, window.innerHeight);

    context.font = fontSize + "px monospace";

    for (let i = 0; i < drops.length; i++) {
        const character =
            characters[Math.floor(Math.random() * characters.length)];

        const x = i * fontSize;
        const y = drops[i] * fontSize;

        context.fillStyle = "#00ff66";
        context.fillText(character, x, y);

        if (y > window.innerHeight && Math.random() > 0.975) {
            drops[i] = 0;
        }

        drops[i] += 0.6;
    }

    requestAnimationFrame(drawMatrix);
}

// START MATRIX
resizeCanvas();

window.addEventListener("resize", resizeCanvas);

drawMatrix();
