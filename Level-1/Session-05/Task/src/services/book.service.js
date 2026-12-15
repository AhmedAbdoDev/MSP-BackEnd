const Book = require("../models/book.model");

exports.create = async (data) => {
  // TODO: Create a new book document
};

exports.findAll = async () => {
  // TODO: Return all books
};

exports.findById = async (id) => {
  return await Book.findById(id);
};

exports.update = async (id, data) => {
  // TODO: Update a book by ID (return updated doc & run validators)
};

exports.delete = async (id) => {
  // TODO: Delete a book by ID
};
