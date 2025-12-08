// script.js

// Library array to hold Book objects
const myLibrary = [];

// Book constructor
function Book(title, author, pages, isRead) {
  if (!new.target) {
    throw new Error("Use 'new' to call Book constructor.");
  }
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.isRead = Boolean(isRead);
  // stable unique id for each book
  this.id = crypto.randomUUID();
}

// prototype method to toggle read status
Book.prototype.toggleRead = function () {
  this.isRead = !this.isRead;
};

// helper: add a book and return it
function addBookToLibrary(title, author, pages, isRead) {
  const newBook = new Book(title, author, pages, isRead);
  myLibrary.push(newBook);
  return newBook;
}

// remove book by id
function removeBookById(id) {
  const idx = myLibrary.findIndex((b) => b.id === id);
  if (idx > -1) {
    myLibrary.splice(idx, 1);
    return true;
  }
  return false;
}

// find book by id
function findBookById(id) {
  return myLibrary.find((b) => b.id === id);
}

// UI: display the books by rebuilding container from myLibrary
function displayBooks() {
  const container = document.getElementById("library-container");
  container.innerHTML = ""; // clear

  if (myLibrary.length === 0) {
    container.innerHTML = `<p style="color: #6b7280">No books — add one with "New Book".</p>`;
    return;
  }

  myLibrary.forEach((book) => {
    const card = document.createElement("article");
    card.className = "book-card";
    card.setAttribute("data-id", book.id);

    card.innerHTML = `
      <div>
        <div class="book-title">${escapeHtml(book.title)}</div>
        <div class="book-meta">${escapeHtml(book.author)} • ${escapeHtml(String(book.pages))} pages</div>
      </div>
      <div>
        <div class="book-meta">Status: <strong>${book.isRead ? "Read" : "Not read"}</strong></div>
      </div>
      <div class="card-actions">
        <button class="small-btn toggle-read">${book.isRead ? "Mark unread" : "Mark read"}</button>
        <button class="small-btn remove">Remove</button>
      </div>
    `;

    container.appendChild(card);
  });
}

// basic escape to avoid injecting HTML in titles/authors
function escapeHtml(str = "") {
  return str
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

/* -----------------------
  Event wiring
-------------------------*/

// show form
document.getElementById("new-book-btn").addEventListener("click", () => {
  document.getElementById("book-form").style.display = "block";
});

// cancel form
document.getElementById("cancel-btn").addEventListener("click", () => {
  const form = document.getElementById("book-form");
  form.reset();
  form.style.display = "none";
});

// handle submit
document.getElementById("book-form").addEventListener("submit", (e) => {
  e.preventDefault();

  const title = document.getElementById("title").value.trim();
  const author = document.getElementById("author").value.trim();
  const pages = document.getElementById("pages").value;
  const isRead = document.getElementById("isRead").checked;

  if (!title || !author || !pages) {
    // client-side sanity check — inputs are required anyway
    return;
  }

  addBookToLibrary(title, author, pages, isRead);

  displayBooks();

  e.target.reset();
  e.target.style.display = "none";
});

// event delegation for toggle and remove (better than per-button listeners)
document.getElementById("library-container").addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;

  const card = e.target.closest(".book-card");
  if (!card) return;

  const id = card.getAttribute("data-id");
  if (!id) return;

  if (btn.classList.contains("remove")) {
    const removed = removeBookById(id);
    if (removed) displayBooks();
  } else if (btn.classList.contains("toggle-read")) {
    const book = findBookById(id);
    if (book) {
      book.toggleRead();
      displayBooks();
    }
  }
});

/* -----------------------
  Sample data to start with
-------------------------*/
addBookToLibrary("The Hobbit", "J.R.R. Tolkien", 310, true);
addBookToLibrary("Eloquent JavaScript", "Marijn Haverbeke", 472, false);
addBookToLibrary("Clean Code", "Robert C. Martin", 464, true);

displayBooks();
