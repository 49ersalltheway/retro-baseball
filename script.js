function showSaves() {
    document.getElementById("title-screen").style.display = "none";
    document.getElementById("save-screen").style.display = "flex";
}

function loadSave(number) {
    let saved = localStorage.getItem("retroBaseballSave" + number);

    if (!saved) {
        localStorage.setItem(
            "retroBaseballSave" + number,
            JSON.stringify({ created: true })
        );
    }

    document.getElementById("save-screen").innerHTML = `
        <h1>RETRO BASEBALL</h1>
        <h2>SAVE ${number}</h2>
        <p>YOUR FRANCHISE</p>
        <button onclick="showSaves()">BACK</button>
    `;
}

function deleteSave(number) {
    let saved = localStorage.getItem("retroBaseballSave" + number);

    if (saved && confirm("Delete Save " + number + "?")) {
        localStorage.removeItem("retroBaseballSave" + number);
    }
}
