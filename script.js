const myLibrary = [];

function Book(title, author, pages, isRead) {
    if (!new.target){
        throw Error("Use 'new' operator to call the constructor.");
    }

    this.title = title;
    this.author = author;
    this.pages =pages;
    this.isRead = isRead;
    this.id = crypto.randomUUID();
}

function addBookToLibrary(title, author, pages, isRead){
    const newBook = new Book(title, author, pages, isRead);
    myLibrary.push(newBook);
}

// Show form when button is clicked
document.getElementById("new-book-btn").addEventListener("click", () => {
  document.getElementById("book-form").style.display = "block";
});

// Handle form submission
document.getElementById("book-form").addEventListener("submit", (e) => {
  e.preventDefault(); // stops page from reloading

  // Get values
  const title = document.getElementById("title").value;
  const author = document.getElementById("author").value;
  const pages = document.getElementById("pages").value;
  const isRead = document.getElementById("isRead").checked;

  // Add to library
  addBookToLibrary(title, author, pages, isRead);

  // Update UI
  displayBooks();

  // Clear form
  e.target.reset();

  // Hide form
  document.getElementById("book-form").style.display = "none";
});
