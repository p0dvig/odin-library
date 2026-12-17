console.log("script loaded");

const tableBody = document.querySelector("tbody");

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

function displayBooksInTable(library) {
    library.forEach(book => {
       const row = document.createElement("tr");
       const title = document.createElement("td")
       title.textContent = book.title;
       const author = document.createElement("td")
       author.textContent = book.author;
       const pages = document.createElement("td")
       pages.textContent = book.pageCount;
       const read = document.createElement("td")
       read.textContent = book.haveRead;
       
       row.append(title, author, pages, read);
       tableBody.appendChild(row);
    });
}

addBookToLibrary("The Hobbit", "J.R.R. Tolkien", 609, false);
addBookToLibrary("Dank Days", "Stoney", 420, true);

displayBooksInTable(myLibrary);