const mongoose = require("mongoose");

// HANDS-ON 01: write the user schema
const userSchema = new mongoose.Schema(
  {
    // REQUIRED fields
    // TODO 1: name      trimmed, 2 to 50 characters
    // TODO 2: age       number, 13 to 120
    // TODO 3: email     unique, lowercase, valid format
    // TODO 4: password  at least 8 characters, hidden from queries (select: false)
    // OPTIONAL fields
    // TODO 5: profilePicture (default empty string), bio (max 160 characters),
    //         reels (array of url strings), location
  } /* TODO 6: add timestamps */,
);

module.exports = mongoose.model("User", userSchema);
