const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema(
  {
    // TODO 1: title         required, trimmed, 2 to 100 chars
    // TODO 2: author        required, trimmed, 2 to 80 chars
    // TODO 3: genre         required, enum ('Fiction', 'Non-Fiction', 'Science', 'Technology', 'History', 'Biography')
    // TODO 4: publishedYear number, 1000 to current year
    // TODO 5: price         required, min 0
    // TODO 6: available     boolean, default true
    // TODO 7: tags          optional array of strings
  } /* TODO 8: add timestamps */,
);

module.exports = mongoose.model("Book", bookSchema);
