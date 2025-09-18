const myLibrary = [];

function Book(title, author, pages, status) {
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.status = status;
}

function addBookToLibrary(list, title, author, pages, status) {
  const book = new Book(title, author, pages, status);
  book.id = crypto.randomUUID();
  list.push(book);
}

addBookToLibrary(myLibrary, "diktia", "kitsios", 123, "flase");
console.log(myLibrary);

const bookShelf = document.getElementById("bookShelf");

const renderBook = (bookShelf) => {
  const parent = document.createElement("div");
  parent.classList.add("book");
  bookShelf.appendChild(parent);

  const titleDiv = document.createElement("div");
  titleDiv.textContent = "Title: the hobbit";
  parent.appendChild(titleDiv);

  const imagesHolder = document.createElement("img");
  imagesHolder.src = "/img/book.svg";
  parent.appendChild(imagesHolder);

  const authorDiv = document.createElement("div");
  authorDiv.textContent = "author: tolkinasdfasdfasdfsdfa";
  parent.appendChild(authorDiv);

  const pagesDiv = document.createElement("div");
  pagesDiv.textContent = "pages: 365";
  parent.appendChild(pagesDiv);

  const statusDiv = document.createElement("div");
  statusDiv.textContent = "Has Been Read";
  parent.appendChild(statusDiv);

  const btnPlaceholder = document.createElement("div");
  parent.appendChild(btnPlaceholder);

  const btnForEdit = document.createElement("button");
  btnForEdit.textContent = "edit";
  btnPlaceholder.appendChild(btnForEdit);

  const btnForDel = document.createElement("button");
  btnForDel.textContent = "delete"; 
  btnPlaceholder.appendChild(btnForDel);
};
