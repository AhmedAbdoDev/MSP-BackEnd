const User = require("../models/userModel");

// Provided: list all users
exports.getUsers = async (req, res, next) => {
  try {
    const users = await User.find().sort({ createdAt: -1 });
    res.json(users);
  } catch (err) {
    next(err);
  }
};

// HANDS-ON 02: complete the three functions below.
// Pattern: try { await ... check null ... respond } catch (err) { next(err); }

exports.createUser = async (req, res, next) => {
  // TODO 1: create the user from req.body and respond 201
  //         (do not send the password back)
  res.status(501).json({ error: "TODO: createUser" });
};

exports.getUser = async (req, res, next) => {
  // TODO 2: find the user by req.params.id; respond 404 if missing
  res.status(501).json({ error: "TODO: getUser" });
};

exports.deleteUser = async (req, res, next) => {
  // TODO 3: delete the user by id; respond 404 if missing, otherwise 204
  res.status(501).json({ error: "TODO: deleteUser" });
};
