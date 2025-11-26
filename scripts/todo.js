const text = document.getElementById("inputText");
const date = document.getElementById("inputDate");
const time = document.getElementById("inputTime");
const button = document.getElementById("btn");
const output = document.getElementById("output");

let toDos = [];

function renderTodos(todos) {
    output.innerHTML = ""; // Prevent duplicates

    todos.forEach((todo, index) => {
        const li = document.createElement("li");
        li.innerHTML = `${todo.todo} - ${todo.date} at ${todo.time} 
                        <button class="clear-btn">Clear</button>`;

        output.appendChild(li);

        const clearBtn = li.querySelector(".clear-btn");
        clearBtn.addEventListener("click", () => {
            todos.splice(index, 1);               // remove from array
            localStorage.setItem("todoList", JSON.stringify(todos));
            renderTodos(todos);                  // re-render list
        });
    });
}

button.addEventListener("click", () => {
    const textTask = text.value;
    const dateTask = date.value;
    const timeTask = time.value;

    if (!textTask || !dateTask || !timeTask) return; // simple validation

    const todoObj = {
        todo: textTask,
        date: dateTask,
        time: timeTask
    };

    toDos.push(todoObj);
    localStorage.setItem("todoList", JSON.stringify(toDos));
    renderTodos(toDos);
});

// Load saved todos on startup
const savedTodo = localStorage.getItem("todoList");
if (savedTodo !== null) {
    toDos = JSON.parse(savedTodo);
    renderTodos(toDos);
}
