const { books } = require("../models/book.model");

exports.create = (data) => {
  //TODO: Write your logic here.
};

exports.findAll = () => {
  //TODO: Write your logic here.
};

exports.findById = (id) => {
  const bookId = Number(id);
  return books.find((book) => book.id === bookId);
};

exports.update = (id, data) => {
  //TODO: Write your logic here.
};

exports.delete = (id) => {
  //TODO: Write your logic here.
};
