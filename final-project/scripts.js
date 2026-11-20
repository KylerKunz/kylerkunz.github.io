let player_1_health = 40
let player_2_health = 40
let player_3_health = 40
let player_4_health = 40

function increase_player_1() {
    player_1_health = player_1_health + 1;
    document.getElementById("p1_health").textContent = player_1_health;
}

function decrease_player_1() {
    player_1_health = player_1_health - 1;
    document.getElementById("p1_health").textContent = player_1_health;
}

function increase_player_2() {
    player_2_health = player_2_health + 1;
    document.getElementById("p2_health").textContent = player_2_health;
}

function decrease_player_2() {
    player_2_health = player_2_health - 1;
    document.getElementById("p2_health").textContent = player_2_health;
}

function increase_player_3() {
    player_3_health = player_3_health + 1;
    document.getElementById("p3_health").textContent = player_3_health;
}

function decrease_player_3() {
    player_3_health = player_3_health - 1;
    document.getElementById("p3_health").textContent = player_3_health;
}

function increase_player_4() {
    player_4_health = player_4_health + 1;
    document.getElementById("p4_health").textContent = player_4_health;
}

function decrease_player_4() {
    player_4_health = player_4_health - 1;
    document.getElementById("p4_health").textContent = player_4_health;
}