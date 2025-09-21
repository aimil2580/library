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

addBookToLibrary(
  myLibrary,
  "The Idiot",
  "Fyodor Dostoyevsky",
  659,
  "In-Progress"
);

addBookToLibrary(
  myLibrary,
  "Beyond Good and Evil",
  "Friedrich Nietzsche",
  200,
  "Has Been Read"
);
addBookToLibrary(myLibrary, "1984", "George Orwell", 328, "In-Progress");

const bookShelf = document.getElementById("bookShelf");

const renderBook = (bookShelf, myLibrary) => {
  for (let i = 0; i < myLibrary.length; i++) {
    const parent = document.createElement("div");
    parent.classList.add("book");
    parent.setAttribute("data-unique-id", `${myLibrary[i].id}`);
    bookShelf.insertBefore(parent,bookShelf.lastChild);

    const titleDiv = document.createElement("div");
    titleDiv.textContent = `Title: ${myLibrary[i].title}`;
    parent.appendChild(titleDiv);

    const imagesHolder = document.createElement("img");
    imagesHolder.src = "/img/book.svg";
    parent.appendChild(imagesHolder);

    const authorDiv = document.createElement("div");
    authorDiv.textContent = `Author: ${myLibrary[i].author}`;
    parent.appendChild(authorDiv);

    const pagesDiv = document.createElement("div");
    pagesDiv.textContent = `Pages: ${myLibrary[i].pages}`;
    parent.appendChild(pagesDiv);

    const statusDiv = document.createElement("div");
    statusDiv.textContent = `Status: ${myLibrary[i].status}`;
    parent.appendChild(statusDiv);

    const btnPlaceholder = document.createElement("div");
    parent.appendChild(btnPlaceholder);

    const btnForEdit = document.createElement("button");
    btnForEdit.classList.add("editBtn");
    btnForEdit.textContent = "edit";
    btnPlaceholder.appendChild(btnForEdit);

    const btnForDel = document.createElement("button");
    btnForDel.classList.add("delBtn");
    btnForDel.textContent = "delete";

    btnForDel.addEventListener("click", () => {
      parent.remove();
      for (let i = 0; i < myLibrary.length; i++) {
        if (parent.getAttribute("data-unique-id") === myLibrary[i].id) {
          myLibrary.splice(i, 1);
        }
      }
    });
    btnPlaceholder.appendChild(btnForDel);
  }
};

const btnForDel = document.querySelector(".delBtn");
//need to add html book to the list

// renderBook(bookShelf, myLibrary);

const renderPlus = (bookShelf) => {
  const plusIconDiv = document.createElement("div");
  plusIconDiv.classList.add("book");
  bookShelf.appendChild(plusIconDiv);

  const imageDiv = document.createElement("div");
  imageDiv.classList.add("addBook");
  plusIconDiv.appendChild(imageDiv);

  const imagePlus = document.createElement("img");
  imagePlus.src = "/img/add.svg";
  imageDiv.appendChild(imagePlus);
};

const plusCard = document.querySelector(".plusCard")
bookShelf.appendChild(plusCard)