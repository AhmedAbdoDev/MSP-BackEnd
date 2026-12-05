const express = require("express");

const PORT = undefined;
const app = express();

let books = [
  {
    id: 1,
    title: "The Pragmatic Programmer",
    author: "Andrew Hunt & David Thomas",
    year: 1999,
  },
  {
    id: 2,
    title: "Clean Code",
    author: "Robert C. Martin",
    year: 2008,
  },
  {
    id: 3,
    title: "Dune",
    author: "Frank Herbert",
    year: 1965,
  },
  {
    id: 4,
    title: "Project Hail Mary",
    author: "Andy Weir",
    year: 2021,
  },
  {
    id: 5,
    title: "Thinking, Fast and Slow",
    author: "Daniel Kahneman",
    year: 2011,
  },
  {
    id: 6,
    title: "The Design of Everyday Things",
    author: "Don Norman",
    year: 1988,
  },
  {
    id: 7,
    title: "Atomic Habits",
    author: "James Clear",
    year: 2018,
  },
];

// TODO: GET /books - return all books, or filter by ?year= query parameter
app.get("/books", (req, res) => {});

// TODO: GET /books/:id - return a single book by id (or 404 if not found)
app.get("/books/:id", (req, res) => {});

// TODO: POST /books - validate body, add a new book, and return 201
app.post("/books", (req, res) => {});

// TODO: DELETE /books/:id - remove a book by id (or 404 if not found)
app.delete("/books/:id", (req, res) => {});

app.listen(PORT, () => {});
