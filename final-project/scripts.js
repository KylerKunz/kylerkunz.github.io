let player_1_health = 40
let player_2_health = 40
let player_3_health = 40
let player_4_health = 40
let winner = 'none'

function check_win(player, opponent1, opponent2, opponent3) {
    if (opponent1 <=0 && opponent2 <=0 && opponent3 <=0){
        document.getElementById(player).style.backgroundImage = "linear-gradient(rgba(27, 27, 27, 0.75), rgba(27, 27, 27, 0.75)), url('./images/Crown.svg')";
        winner = player
    }
}

function check_win_player1(){
    check_win("player_1_life_counter", player_2_health, player_3_health, player_4_health)
}
function check_win_player2(){
    check_win("player_2_life_counter", player_1_health, player_3_health, player_4_health)
}
function check_win_player3(){
    check_win("player_3_life_counter", player_1_health, player_2_health, player_4_health)
}
function check_win_player4(){
    check_win("player_4_life_counter", player_1_health, player_2_health, player_3_health)
}


function increase_player_1() {
    player_1_health = player_1_health + 1;
    document.getElementById("p1_health").textContent = player_1_health;
    if (player_1_health > 0) {
        document.getElementById("player_1_life_counter").style.backgroundImage = "none";
        winner = 'none'
    }
}

function decrease_player_1() {
    player_1_health = player_1_health - 1;
    document.getElementById("p1_health").textContent = player_1_health;
    if (player_1_health <= 0) {
        document.getElementById("player_1_life_counter").style.backgroundImage = "linear-gradient(rgba(27, 27, 27, 0.75), rgba(27, 27, 27, 0.75)), url('./images/Skull.svg')";
    }

    if (winner === 'none') {
        check_win_player2()
        check_win_player3()
        check_win_player4()
    }
}

function increase_player_2() {
    player_2_health = player_2_health + 1;
    document.getElementById("p2_health").textContent = player_2_health;
    if (player_2_health > 0) {
        document.getElementById("player_2_life_counter").style.backgroundImage = "none";
        winner = 'none'
    }
}


function decrease_player_2() {
    player_2_health = player_2_health - 1;
    document.getElementById("p2_health").textContent = player_2_health;
    if (player_2_health <= 0) {
        document.getElementById("player_2_life_counter").style.backgroundImage = "linear-gradient(rgba(27, 27, 27, 0.75), rgba(27, 27, 27, 0.75)), url('./images/Skull.svg')";
    }
    
    if (winner === 'none') {
        check_win_player1()
        check_win_player3()
        check_win_player4()
    }

}


function increase_player_3() {
    player_3_health = player_3_health + 1;
    document.getElementById("p3_health").textContent = player_3_health;
    if (player_3_health > 0) {
        document.getElementById("player_3_life_counter").style.backgroundImage = "none";
        winner = 'none'
    }
}

function decrease_player_3() {
    player_3_health = player_3_health - 1;
    document.getElementById("p3_health").textContent = player_3_health;
    if (player_3_health <= 0) {
        document.getElementById("player_3_life_counter").style.backgroundImage = "linear-gradient(rgba(27, 27, 27, 0.75), rgba(27, 27, 27, 0.75)), url('./images/Skull.svg')";
    }
    
    if (winner === 'none') {
        check_win_player1()
        check_win_player2()
        check_win_player4()
    }
}

function increase_player_4() {
    player_4_health = player_4_health + 1;
    document.getElementById("p4_health").textContent = player_4_health;
    if (player_4_health > 0) {
        document.getElementById("player_4_life_counter").style.backgroundImage = "none";
        winner = 'none'
    }
}

function decrease_player_4() {
    player_4_health = player_4_health - 1;
    document.getElementById("p4_health").textContent = player_4_health;
    if (player_4_health <= 0) {
        document.getElementById("player_4_life_counter").style.backgroundImage = "linear-gradient(rgba(27, 27, 27, 0.75), rgba(27, 27, 27, 0.75)), url('./images/Skull.svg')";
    }
    
    if (winner === 'none') {
        check_win_player1()
        check_win_player2()
        check_win_player3()
    }
}

