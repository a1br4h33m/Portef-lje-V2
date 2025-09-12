const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

const levelImages = [
    'Images/Level-1.png',
    'Images/Level-2.png',
    'Images/Level-3.png',
    'Images/Level-4.png'
];

let currentLevel = 0;
const background = new Image();

const tank = {
    player: { x: 100, y: 500, health: 100, displayHealth: 100 },
    enemy: { x: 450, y: 500, health: 100, displayHealth: 100 }
};

let isPlayerTurn = true;

const gravity = 0.1;

// UI Elements
const levelMenu = document.getElementById('levelMenu');
const gameContainer = document.getElementById('gameContainer');
const exitLevelBtn = document.getElementById('exitLevelBtn');

class Projectile {
    constructor(x, y, velocityX, velocityY, color, shooter, target) {
        this.x = x;
        this.y = y;
        this.velocityX = velocityX;
        this.velocityY = velocityY;
        this.color = color;
        this.active = true;
        this.shooter = shooter;
        this.target = target;
    }

    move() {
        this.velocityY += gravity;
        this.x += this.velocityX;
        this.y += this.velocityY;

        if (this.y > canvas.height || this.x < 0 || this.x > canvas.width) {
            this.active = false;
        }

        if (this.x > this.target.x && this.x < this.target.x + 50 && this.y > this.target.y && this.y < this.target.y + 30) {
            this.target.health -= 20;
            this.target.health = Math.max(this.target.health, 0);
            alert((isPlayerTurn ? 'Player' : 'Enemy') + ' hit the target!');
            this.active = false;
        }
    }

    draw() {
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, 3, 0, Math.PI * 2);
        ctx.fill();
    }
}

let currentProjectile = null;

function loadLevel(level) {
    currentLevel = level;
    tank.player.health = tank.player.displayHealth = 100;
    tank.enemy.health = tank.enemy.displayHealth = 100 + (level * 20);
    background.src = levelImages[level];
    isPlayerTurn = true;
}

background.onload = drawGame;

function drawTank(x, y, color) {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, 50, 30);
}

function drawTopHealthBars() {
    tank.player.displayHealth += (tank.player.health - tank.player.displayHealth) * 0.1;
    tank.enemy.displayHealth += (tank.enemy.health - tank.enemy.displayHealth) * 0.1;

    ctx.font = 'bold 20px Verdana';
    ctx.textBaseline = 'top';

    // Player
    ctx.fillStyle = 'black';
    ctx.fillText('You', 21, 11);
    ctx.fillStyle = 'lightblue';
    ctx.fillText('You', 20, 10);
    ctx.strokeStyle = 'black';
    ctx.lineWidth = 2;
    ctx.strokeRect(20, 35, 160, 24);
    ctx.fillStyle = '#555';
    ctx.fillRect(20, 35, 160, 24);
    ctx.fillStyle = '#2ecc71';
    ctx.fillRect(20, 35, 160 * (tank.player.displayHealth / 100), 24);
    ctx.fillStyle = 'white';
    ctx.fillText(Math.round(tank.player.displayHealth) + '%', 85, 37);

    // Enemy
    const rightX = canvas.width - 180;
    ctx.fillStyle = 'black';
    ctx.fillText('Enemy', rightX + 1, 11);
    ctx.fillStyle = 'lightblue';
    ctx.fillText('Enemy', rightX, 10);
    ctx.fillStyle = '#555';
    ctx.strokeStyle = 'black';
    ctx.lineWidth = 2;
    ctx.strokeRect(rightX, 35, 160, 24);
    ctx.fillStyle = '#555';
    ctx.fillRect(rightX, 35, 160, 24);
    ctx.fillStyle = '#e74c3c';
    ctx.fillRect(rightX, 35, 160 * (tank.enemy.displayHealth / (100 + currentLevel * 20)), 24);
    ctx.fillStyle = 'white';
    ctx.fillText(Math.round(tank.enemy.displayHealth / (100 + currentLevel * 20) * 100) + '%', rightX + 60, 37);
}

function drawGame() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(background, 0, 0, canvas.width, canvas.height);

    drawTank(tank.player.x, tank.player.y, '#3498db');
    drawTank(tank.enemy.x, tank.enemy.y, '#e74c3c');

    drawTopHealthBars();

    if (currentProjectile && currentProjectile.active) {
        currentProjectile.draw();
    }
}

function animate() {
    if (currentProjectile && currentProjectile.active) {
        currentProjectile.move();
        drawGame();
        requestAnimationFrame(animate);
    } else if (currentProjectile && !currentProjectile.active) {
        checkGameOver();
        isPlayerTurn = !isPlayerTurn;
        if (!isPlayerTurn) setTimeout(enemyAction, 1000);
        currentProjectile = null;
        drawGame();
    }
}

canvas.addEventListener('click', function(event) {
    if (!isPlayerTurn || currentProjectile) return;

    const rect = canvas.getBoundingClientRect();
    const mouseX = event.clientX - rect.left;
    const mouseY = event.clientY - rect.top;

    const angle = Math.atan2(mouseY - tank.player.y, mouseX - tank.player.x);
    const velocity = 9;

    const velocityX = velocity * Math.cos(angle);
    const velocityY = velocity * Math.sin(angle);

    currentProjectile = new Projectile(tank.player.x + 25, tank.player.y, velocityX, velocityY, '#f1c40f', tank.player, tank.enemy);
    animate();
});

function enemyAction() {
    const dx = (tank.player.x + 25) - (tank.enemy.x + 25);
    const dy = tank.player.y - tank.enemy.y;

    const angleVariation = (Math.random() - 0.5) * 0.2;
    const angle = Math.atan2(dy, dx) + angleVariation;
    const velocity = 9;

    const velocityX = velocity * Math.cos(angle);
    const velocityY = velocity * Math.sin(angle);

    currentProjectile = new Projectile(tank.enemy.x + 25, tank.enemy.y, velocityX, velocityY, '#f39c12', tank.enemy, tank.player);
    animate();
}

function enterLevel(level) {
    levelMenu.style.display = 'none';
    gameContainer.style.display = 'flex';
    loadLevel(level);
}

function exitToMenu() {
    gameContainer.style.display = 'none';
    levelMenu.style.display = 'flex';
}

document.querySelectorAll('.level-btn').forEach(button => {
    button.addEventListener('click', () => {
        enterLevel(parseInt(button.getAttribute('data-level')));
    });
});

exitLevelBtn.addEventListener('click', exitToMenu);

document.getElementById('settingsBtn').addEventListener('click', () => {
    alert('Settings coming soon!');
});

function checkGameOver() {
    if (tank.enemy.health <= 0) {
        setTimeout(() => {
            alert('You won this level!');
            exitToMenu();
        }, 1500);
    } else if (tank.player.health <= 0) {
        setTimeout(() => {
            alert('You lost this level!');
            exitToMenu();
        }, 1500);
    }
}
