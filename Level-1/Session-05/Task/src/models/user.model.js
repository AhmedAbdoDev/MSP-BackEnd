const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    // TODO 1: name           required, trimmed, 2 to 50 chars
    // TODO 2: email          required, unique, lowercase, trimmed, valid email format
    // TODO 3: password       required, min 8 chars, hidden from queries (select: false)
    // TODO 4: age            optional, 13 to 120
    // TODO 5: role           enum ('member', 'librarian', 'admin'), default 'member'
    // TODO 6: borrowedBooks  optional array of Book ObjectId references
  } /* TODO 7: add timestamps */,
);

module.exports = mongoose.model("User", userSchema);
