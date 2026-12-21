
// RETRO BASEBALL SAVE SYSTEM

function showSaves() {
    document.getElementById("title-screen").style.display = "none";
    document.getElementById("save-screen").style.display = "flex";

    updateSaveSlots();
}

// Check which save slots are occupied
function updateSaveSlots() {
    for (let i = 1; i <= 5; i++) {
        const saved = localStorage.getItem("retroBaseballSave" + i);

        const button = document.querySelector(
            `.save-row:nth-child(${i}) .new-game-button`
        );

        const deleteButton = document.querySelector(
            `.save-row:nth-child(${i}) .delete-button`
        );

        if (saved) {
            button.textContent = "LOAD";
            deleteButton.style.visibility = "visible";
        } else {
            button.textContent = "NEW GAME";
            deleteButton.style.visibility = "hidden";
        }
    }
}

// Create a new save or load an existing one
function createSave(number) {
    const key = "retroBaseballSave" + number;
    const saved = localStorage.getItem(key);

    if (saved) {
        loadSave(number);
        return;
    }

    localStorage.setItem(key, JSON.stringify({
        saveNumber: number,
        created: true
    }));

    updateSaveSlots();

    alert("SAVE " + number + " CREATED!");
}

// Load an existing save
function loadSave(number) {
    alert("SAVE " + number + " SELECTED! NEXT UP: YOUR NEW FRANCHISE.");
}

// Delete a save
function deleteSave(number) {
    const key = "retroBaseballSave" + number;

    if (localStorage.getItem(key)) {
        if (confirm("DELETE SAVE " + number + "?")) {
            localStorage.removeItem(key);
            updateSaveSlots();
        }
    }
}

// Allow any keyboard key to leave the title screen
document.addEventListener("keydown", function(event) {
    const titleScreen = document.getElementById("title-screen");

    if (titleScreen.style.display !== "none") {
        showSaves();
    }
});
