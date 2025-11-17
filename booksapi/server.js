// Import Express
const express = require("express");
const app = express();

// Middleware – to read JSON body
app.use(express.json());

// Temporary in-memory data store
let books = [
  { id: 1, title: "Harry Potter", author: "J.K. Rowling" },
  { id: 2, title: "The Alchemist", author: "Paulo Coelho" }
];

// HOME Route
app.get("/", (req, res) => {
  res.send("Books API is Running 🚀");
});

/* ───────────────────────────────────────────────
   1. GET All Books
────────────────────────────────────────────── */
app.get("/books", (req, res) => {
  res.json(books);
});

/* ───────────────────────────────────────────────
   2. GET Book by ID
────────────────────────────────────────────── */
app.get("/books/:id", (req, res) => {
  const book = books.find(b => b.id === parseInt(req.params.id));
  if (!book) return res.status(404).json({ message: "Book not found" });
  res.json(book);
});

/* ───────────────────────────────────────────────
   3. POST – Add a New Book
────────────────────────────────────────────── */
app.post("/books", (req, res) => {
  const { title, author } = req.body;

  const newBook = {
    id: books.length + 1,
    title,
    author
  };

  books.push(newBook);
  res.status(201).json(newBook);
});

/* ───────────────────────────────────────────────
   4. PUT – Update Book
────────────────────────────────────────────── */
app.put("/books/:id", (req, res) => {
  const book = books.find(b => b.id === parseInt(req.params.id));
  if (!book) return res.status(404).json({ message: "Book not found" });

  const { title, author } = req.body;

  book.title = title || book.title;
  book.author = author || book.author;

  res.json(book);
});

/* ───────────────────────────────────────────────
   5. DELETE – Remove Book
────────────────────────────────────────────── */
app.delete("/books/:id", (req, res) => {
  const id = parseInt(req.params.id);
  books = books.filter(b => b.id !== id);
  res.json({ message: "Book deleted successfully" });
});

// Run the Server
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});