let countNumber = 0;

const myHeading = document.querySelector("h1");
const increment = document.getElementById("incrementButton");
const decrement = document.getElementById("decrementButton");
const reset = document.getElementById("reset");

function updateDisplay() {
    myHeading.textContent = countNumber;
    localStorage.setItem("count", countNumber)
}

const savedCount = localStorage.getItem("count");
if (savedCount !== null) {
    countNumber = parseInt(savedCount, 10);
}
updateDisplay();

increment.addEventListener("click", () => {
    countNumber++;
    myHeading.textContent = countNumber;
    updateDisplay();
})

decrement.addEventListener("click", () => {
    countNumber--;
    myHeading.textContent = countNumber
    updateDisplay();
})

reset.addEventListener("click", () => {
    countNumber = 0;
    myHeading.textContent = countNumber;
    updateDisplay();
})


function add(a, b) {
  return a + b;
}



