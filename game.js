const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

let lira = { x: 100, y: 300, hp: 100, color: "#ff4d4d" };
let roku = { x: 600, y: 300, hp: 100, color: "#4dd2ff" };

let keys = {};

window.addEventListener("keydown", e => keys[e.key] = true);
window.addEventListener("keyup", e => keys[e.key] = false);

function drawCharacter(char) {
    ctx.fillStyle = char.color;
    ctx.fillRect(char.x, char.y - 50, 40, 50);
}

function drawHealthBars() {
    ctx.fillStyle = "red";
    ctx.fillRect(20, 20, lira.hp * 2, 20);
    ctx.fillStyle = "blue";
    ctx.fillRect(760 - roku.hp * 2, 20, roku.hp * 2, 20);
}

function update() {
    if (keys["a"]) lira.x -= 5;
    if (keys["d"]) lira.x += 5;
    if (keys["f"] && Math.abs(lira.x - roku.x) < 60) {
        roku.hp -= 1;
    }

    if (roku.x > lira.x) roku.x -= 2;
    if (roku.x < lira.x) roku.x += 2;
    if (Math.abs(roku.x - lira.x) < 60) {
        lira.hp -= 0.5;
    }

    lira.hp = Math.max(0, lira.hp);
    roku.hp = Math.max(0, roku.hp);
}

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawHealthBars();
    drawCharacter(lira);
    drawCharacter(roku);
}

function gameLoop() {
    update();
    draw();
    if (lira.hp <= 0 || roku.hp <= 0) {
        ctx.fillStyle = "#fff";
        ctx.font = "40px sans-serif";
        ctx.fillText(lira.hp <= 0 ? "Roku Wins!" : "Lira Wins!", 300, 200);
        return;
    }
    requestAnimationFrame(gameLoop);
}

gameLoop();