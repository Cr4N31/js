const input = document.getElementById("noteInput");
const button = document.getElementById("addBtn");
const list = document.getElementById("notesList");

let notes = [];

const saved = localStorage.getItem("notes");
if (saved !== null) {
    notes = JSON.parse(saved);
    renderNotes();
}


button.addEventListener("click", addNotes);

function renderNotes() {
    list.innerHTML = "";
    notes.forEach((note, index) => {
            const li = document.createElement("li");
            li.textContent = note;

            const deleteBtn = document.createElement("button");
            deleteBtn.textContent = "Delete";

            deleteBtn.addEventListener("click" , () => {
                notes.splice(index, 1);
                localStorage.setItem("notes", JSON.stringify(notes));
                renderNotes();
            })

            li.appendChild(deleteBtn);
            list.appendChild(li)
        })
    }

function addNotes() {
    const newInput = input.value;
    if (!newInput) return;

    notes.push(newInput);

    if (notes.length > 20) {
        notes.shift(); // remove oldest note
    }

    localStorage.setItem("notes", JSON.stringify(notes));
    renderNotes();
    input.value = "";
}
