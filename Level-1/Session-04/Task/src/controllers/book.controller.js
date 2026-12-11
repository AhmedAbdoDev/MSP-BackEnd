const service = require("../services/book.service");

exports.createBook = (req, res, next) => {
  //TODO: Write your logic here.
};

exports.getAll = (req, res, next) => {
  //TODO: Write your logic here.
};

exports.getOne = (req, res, next) => {
  try {
    const book = service.findById(req.params.id);
    if (!book) {
      return res.status(404).json({
        success: false,
        message: "Book not found.",
      });
    }
    return res.status(200).json({
      success: true,
      message: "Book retrieved successfully.",
      data: book,
    });
  } catch (err) {
    next(err);
  }
};

exports.updateBook = (req, res, next) => {
  //TODO: Write your logic here.
};

exports.deleteBook = (req, res, next) => {
  //TODO: Write your logic here.
};
