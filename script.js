
let homeScore = 0;
let awayScore = 0;
let inning = 1;

function startGame() {
    document.getElementById("game").innerHTML = `
        <h2>PLAY BALL!</h2>
        <p>HOME: ${homeScore} | AWAY: ${awayScore}</p>
        <p>INNING: ${inning}</p>
        <h3>You're up to bat!</h3>
        <button onclick="swing()">SWING!</button>
    `;
}

function swing() {
    let result = Math.random();

    let message = "";

    if (result < 0.15) {
        homeScore += 1;
        message = "HOME RUN!";
    } else if (result < 0.40) {
        message = "BASE HIT!";
    } else if (result < 0.65) {
        message = "FOUL BALL!";
    } else {
        message = "STRIKE!";
    }

    document.getElementById("game").innerHTML = `
        <h2>${message}</h2>
        <p>HOME: ${homeScore} | AWAY: ${awayScore}</p>
        <p>INNING: ${inning}</p>
        <button onclick="startGame()">NEXT PITCH</button>
    `;
}
