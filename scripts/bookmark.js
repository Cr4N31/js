const title = document.getElementById("titleInput");
const url = document.getElementById("urlInput");
const bookList = document.getElementById("bookmarkList");
const button = document.getElementById("addBtn");

let bookmarks = [];

const saved = localStorage.getItem("bookmarks");
if(saved !== null) {
    bookmarks = JSON.parse(saved);
    renderBookmarks();
}

button.addEventListener("click", addBookmarks);

function renderBookmarks() {
    bookList.innerHTML = "";
    bookmarks.forEach((bookmark, index) => {
        const li = document.createElement("li");
        const span = document.createElement("span");
        span.textContent = bookmark.title;

        const a = document.createElement("a");
        a.href = bookmark.url;
        a.textContent = "Visit";
        a.target = "_blank";
        a.rel = "noopener noreferrer"; // security protection

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.addEventListener("click", () => {
            bookmarks.splice(index, 1);
            localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
            renderBookmarks();
        }) 
        li.appendChild(span);
        li.appendChild(a);
        li.appendChild(deleteBtn);

        // Add <li> to the list
        bookList.appendChild(li);
    })
}

function addBookmarks() {
    const titleValue = title.value;
    const urlValue = url.value;

    if(!titleValue && !urlValue) return;
    
    const newBookmarks = {
        title : titleValue,
        url : urlValue 
    };

    bookmarks.push(newBookmarks);
    localStorage.setItem("bookmarks", JSON.stringify(bookmarks))
    renderBookmarks();

    title.value = "";
    url.value = "";

}