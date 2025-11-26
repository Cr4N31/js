const rgbText = document.getElementById("rgbText");
const button = document.getElementById("changeBtn");

function colorChanger () {
    let r = Math.floor(Math.random() * 256);
    let g = Math.floor(Math.random() * 256);
    let b = Math.floor(Math.random() * 256);

    return `rgb(${r}, ${g}, ${b})`;

   
}

button.addEventListener("click" , () => {
    const newColor = colorChanger();
    document.body.style.backgroundColor = newColor;
    rgbText.textContent = newColor;
    saveColor(newColor);
})


function saveColor(color) {
    localStorage.setItem("bgColor", color);
}

window.addEventListener("DOMContentLoaded", () => {
    const saved = localStorage.getItem("bgColor")
    if (saved !== null) {
        document.body.style.backgroundColor = saved;
        rgbText.textContent = saved;
    }
})
