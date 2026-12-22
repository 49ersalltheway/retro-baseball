// RETRO BASEBALL SAVE SYSTEM
let currentSaveNumber = null;

function showSaves() {
    document.getElementById("title-screen").style.display = "none";
    document.getElementById("save-screen").style.display = "flex";
    updateSaveSlots();
}

// Update all five save slots
function updateSaveSlots() {
    const rows = document.querySelectorAll(".save-row");

    rows.forEach((row, index) => {
        const number = index + 1;
        const saved = localStorage.getItem("retroBaseballSave" + number);

        const button = row.querySelector(".new-game-button");
        const deleteButton = row.querySelector(".delete-button");

        button.textContent = saved ? "LOAD" : "NEW GAME";
        deleteButton.style.visibility = saved ? "visible" : "hidden";
    });
}

// Create a new save or load an existing one
function createSave(number) {
    const key = "retroBaseballSave" + number;

    if (localStorage.getItem(key)) {
        loadSave(number);
        return;
    }

    localStorage.setItem(key, JSON.stringify({
        saveNumber: number,
        created: true
    }));
currentSaveNumber = number;
    
    showWelcome();
}

// Show welcome screen
function showWelcome() {
    document.getElementById("save-screen").style.display = "none";
    document.getElementById("welcome-screen").style.display = "flex";
}

// Load an existing save
function loadSave(number) {
    alert("SAVE " + number + " SELECTED! Loading will be connected later.");
}

// Delete a save
function deleteSave(number) {
    const key = "retroBaseballSave" + number;

    if (confirm("DELETE SAVE " + number + "?")) {
        localStorage.removeItem(key);
        updateSaveSlots();
    }
}

// Continue to career setup
function showNewCareer() {
    document.getElementById("welcome-screen").style.display = "none";
    document.getElementById("career-screen").style.display = "flex";
}

// Keyboard controls for title screen
document.addEventListener("keydown", function() {
    const titleScreen = document.getElementById("title-screen");

    if (titleScreen.style.display !== "none") {
        showSaves();
    }
});

function abandonCareer() {
    if (currentSaveNumber !== null) {
        localStorage.removeItem("retroBaseballSave" + currentSaveNumber);
        currentSaveNumber = null;
    }

    document.getElementById("career-screen").style.display = "none";
    document.getElementById("title-screen").style.display = "flex";
}

function showNews() {
    document.getElementById("career-screen").style.display = "none";
    document.getElementById("news-screen").style.display = "block";
}

function showTutorial() {
    document.getElementById("news-screen").style.display = "none";
    document.getElementById("tutorial-screen").style.display = "block";
}

function showHomeScreen() {
    document.getElementById("tutorial-screen").style.display = "none";
    document.getElementById("home-screen").style.display = "block";
}
