console.log("script loaded");

const tableBody = document.querySelector("tbody");
const dialog = document.querySelector("dialog");
const form = document.querySelector("form");
const checkbox = document.querySelector("#read");

const myLibrary = [];

function Book(title, author, pageCount, haveRead) {
    this.id = crypto.randomUUID();
    this.title = title;
    this.author = author;
    this.pageCount = pageCount;
    this.haveRead = haveRead;
}

function addBookToLibrary(title, author, pageCount, haveRead) {
    const newBook = new Book(title, author, pageCount, haveRead);
    myLibrary.push(newBook);
    return newBook;
}

Book.prototype.updateReadStatus = function() {
    this.haveRead = !this.haveRead;
}

function displayBooksInTable(library) {
    tableBody.replaceChildren();

    library.forEach(book => {
       const row = document.createElement("tr");
       row.dataset.id = book.id;

       const title = document.createElement("td")
       title.textContent = book.title;

       const author = document.createElement("td")
       author.textContent = book.author;

       const pages = document.createElement("td")
       pages.textContent = book.pageCount;

       const read = document.createElement("td")
       read.textContent = book.haveRead;

       const delBook = document.createElement("td");
       const delBtn = document.createElement("button");
       delBtn.textContent = "x";
       delBtn.addEventListener("click", () => {
        const idx = myLibrary.findIndex(book => book.id === row.dataset.id);
        myLibrary.splice(idx, 1);
        displayBooksInTable(myLibrary);
       });
       delBook.appendChild(delBtn);
       
       const updateStatus = document.createElement("td");
       const updateStatusBtn = document.createElement("button");
       updateStatusBtn.textContent = "update status";
       updateStatusBtn.addEventListener("click", () => {
        const book = myLibrary.find(book => book.id === row.dataset.id);
        book.updateReadStatus();
        displayBooksInTable(myLibrary);
       });
       updateStatus.appendChild(updateStatusBtn);

       row.append(title, author, pages, read, delBook, updateStatus);
       tableBody.appendChild(row);
    });
}

form.addEventListener("submit", e => {
    e.preventDefault();
    
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());

    const book = new Book(
        data.title,
        data.author,
        data.pages,
        checkbox.checked
    );

    myLibrary.push(book);
    displayBooksInTable(myLibrary);

    form.reset();
    dialog.requestClose();
})

addBookToLibrary("The Hobbit", "J.R.R. Tolkien", 609, false);
addBookToLibrary("Dank Days", "Stoney", 420, true);

displayBooksInTable(myLibrary);