// Funksjon for å beregne spillerens helse basert på items
function setPlayerHealth(player) {
    let baseHealth = 100;

    player.items.forEach((item) => {
        if (item.health) {
            baseHealth += item.health;
        }
    });

    return baseHealth;
}

// Definer spilleren
let player = {
    name: "Player",
    items: [{ type: "Sword", damage: 15 }, { type: "Armor", health: 50 }],
    abilities: [
        { name: "Basic Attack", damage: 10 },
        { name: "Special Attack", damage: 20 },
        { name: "Uppercut", damage: 40 },
    ],
    health: 0, // Vil bli satt nedenfor
    maxHealth: 0, // Vil bli satt nedenfor
};

// Sett helseverdiene etter opprettelsen av player
player.health = setPlayerHealth(player);
player.maxHealth = player.health;

// Definer fienden
let enemy = {
    name: "Enemy",
    abilities: [
        { name: "Scratch", damage: 8 },
        { name: "Bite", damage: 15 },
    ],
    health: 100,
    maxHealth: 100,
};

// Funksjon for å hente en tilfeldig evne fra fienden
function getRandomAbility() {
    let randomIndex = Math.floor(Math.random() * enemy.abilities.length);
    return enemy.abilities[randomIndex];
}

// Funksjon for å håndtere spillerens angrep
function playerAttack(ability) {
    enemy.health -= ability.damage;
    updateHealthBars();
    if (enemy.health <= 0) {
        endGame('player');
    } else {
        enemyAttack();
    }
}

// Funksjon for fiendens angrep
function enemyAttack() {
    let attack = getRandomAbility();
    let damage = attack.damage;

    player.health -= damage;
    updateHealthBars();

    if (player.health <= 0) {
        endGame('enemy');
    }
}

// Funksjon for å oppdatere helsestolper
function updateHealthBars() {
    let playerHealthBarWidth = (player.health <= 0) ? 0 : (player.health * 100 / player.maxHealth);
    document.getElementById('player-health').style.width = playerHealthBarWidth + '%';

    let enemyHealthBarWidth = (enemy.health <= 0) ? 0 : (enemy.health * 100 / enemy.maxHealth);
    document.getElementById('enemy-health').style.width = enemyHealthBarWidth + '%';
}

// Funksjon som viser vinner
function endGame(winner) {
    if (winner === 'player') {
        alert('You defeated the enemy!');
    } else {
        alert('You were defeated by the enemy!');
    }
}

// Funksjon som legger til angrep i UI
function addAttacks(character) {
    let attackContainer = document.getElementById("attack-container");

    for (let i = 0; i < character.abilities.length; i++) {
        let ability = character.abilities[i];
        let button = document.createElement("button");
        button.textContent = ability.name;
        button.setAttribute("data-ability", JSON.stringify(ability));
        button.addEventListener("click", function () {
            let abilityData = JSON.parse(this.getAttribute("data-ability"));
            playerAttack(abilityData);
        });
        attackContainer.appendChild(button);
    }
}

// Vent til DOM-en er ferdig lastet før vi oppdaterer UI
document.addEventListener("DOMContentLoaded", function () {
    updateHealthBars(); // Oppdater helsestolpene
    addAttacks(player); // Legg til spillerens angrep
});