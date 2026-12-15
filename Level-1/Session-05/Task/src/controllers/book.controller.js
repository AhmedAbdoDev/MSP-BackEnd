const service = require("../services/book.service");

exports.createBook = async (req, res, next) => {
  // TODO: Create book and return 201
};

exports.getAll = async (req, res, next) => {
  // TODO: Retrieve all books and return 200
};

exports.getOne = async (req, res, next) => {
  try {
    const book = await service.findById(req.params.id);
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

exports.updateBook = async (req, res, next) => {
  // TODO: Update book by ID (404 if not found, 200 if updated)
};

exports.deleteBook = async (req, res, next) => {
  // TODO: Delete book by ID (404 if not found, 200/204 if deleted)
};
