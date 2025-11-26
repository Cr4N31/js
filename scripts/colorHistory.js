const colorPicker = document.getElementById("colorPicker");
const previewBox = document.getElementById("previewBox");
const output = document.getElementById("output");

let colorHistory = [];

function colorChanger() {
    const newColor = colorPicker.value;

    previewBox.style.backgroundColor = newColor;
    saveColor(newColor);
    renderHistory();
}

function saveColor(color) {
    if (!colorHistory.includes(color)) {
        colorHistory.push(color);

        // Limit to 20 most recent colors
        if (colorHistory.length > 20) {
            colorHistory.shift();
        }

        localStorage.setItem("colorHistory", JSON.stringify(colorHistory));
    }

    // Save latest color for preview on reload
    localStorage.setItem("lastColor", color);
}

function renderHistory() {
    output.innerHTML = "";

    colorHistory.forEach((color) => {
        const div = document.createElement("div");
        div.classList.add("history-item");
        div.style.backgroundColor = color;

        div.addEventListener("click", () => {
            previewBox.style.backgroundColor = color;
            colorPicker.value = color;
        });

        output.appendChild(div);
    });
}

// Load saved data
window.addEventListener("DOMContentLoaded", () => {
    const savedHistory = localStorage.getItem("colorHistory");
    const lastUsed = localStorage.getItem("lastColor");

    if (savedHistory) {
        colorHistory = JSON.parse(savedHistory);
        renderHistory();
    }

    if (lastUsed) {
        previewBox.style.backgroundColor = lastUsed;
        colorPicker.value = lastUsed;
    }
});

// Trigger change automatically when user picks a new color
colorPicker.addEventListener("input", colorChanger);
