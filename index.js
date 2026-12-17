console.log("script loaded");

const myLibrary = [];

function Book(title, author, pageCount, haveRead) {
    self.id = crypto.randomUUID();
    self.title = title;
    self.author = author;
    self.pageCount = pageCount;
    self.haveRead = haveRead;
}

function addBookToLibrary(title, author, pageCount, haveRead) {
    let book = new Book(title, author, pageCount, haveRead);
    myLibrary.push(book);
}