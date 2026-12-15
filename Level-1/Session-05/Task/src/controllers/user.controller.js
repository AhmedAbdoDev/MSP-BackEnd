const service = require("../services/user.service");

exports.createUser = async (req, res, next) => {
  try {
    // TODO: Create user and return 201 (without password)
  } catch (err) {
    next(err);
  }
};

exports.getAll = async (req, res, next) => {
  try {
    // TODO: Retrieve all users and return 200
  } catch (err) {
    next(err);
  }
};

exports.getOne = async (req, res, next) => {
  try {
    // TODO: Retrieve user by ID (404 if not found, 200 otherwise)
  } catch (err) {
    next(err);
  }
};

exports.updateUser = async (req, res, next) => {
  try {
    // TODO: Update user by ID (404 if not found, 200 otherwise)
  } catch (err) {
    next(err);
  }
};

exports.deleteUser = async (req, res, next) => {
  try {
    // TODO: Delete user by ID (404 if not found, 200/204 otherwise)
  } catch (err) {
    next(err);
  }
};
