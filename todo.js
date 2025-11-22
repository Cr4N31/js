const text = document.getElementById("inputText");
const date = document.getElementById("inputDate");
const time = document.getElementById("inputTime");
const button = document.getElementById("btn");
const output = document.getElementById("output")

const toDos = [];

function renderTodos(){
    const li = document.createElement("li");
    li.innerHTML += `${text.value} - ${date.value} at ${time.value} <button class="clear-btn">Clear</button>`;
    output.appendChild(li);

    const clearBtn = li.querySelector(".clear-btn");
    clearBtn.addEventListener("click", () => {
        li.remove();
    });
}

button.addEventListener("click" , () => {
    const textTask = text.value;
    const dateTask = date.value;
    const timeTask = time.value;

    console.log(textTask, dateTask, timeTask);

    const todoObj = {
        todo : text.value,
        date : date.value,
        time : time.value
    }

    toDos.push(todoObj);
    console.log(toDos);
    renderTodos(toDos); // Renders To Do list and deploy on the document

    text.value = " ";
    date.value = " ";
    time.value = " ";
});


