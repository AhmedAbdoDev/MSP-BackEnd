const mongoose = require("mongoose");

// Rejects ids that are not valid ObjectIds (e.g. /api/users/abc) with 400
exports.validateId = (req, res, next) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ error: "Invalid user id" });
  }
  next();
};

// Unknown route -> 404
exports.notFound = (req, res) => {
  res
    .status(404)
    .json({ error: `Route not found: ${req.method} ${req.originalUrl}` });
};

// Central error handler (must be registered last, with 4 arguments)
exports.errorHandler = (err, req, res, next) => {
  if (err.name === "ValidationError") {
    const errors = Object.values(err.errors).map((e) => e.message);
    return res.status(400).json({ errors });
  }
  if (err.name === "CastError") {
    return res.status(400).json({ error: "Invalid id" });
  }
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ error: "Invalid JSON body" });
  }
  if (err.code === 11000) {
    // duplicate key (unique field)
    const field = Object.keys(err.keyValue || {})[0] || "value";
    return res.status(409).json({ error: `${field} already exists` });
  }
  console.error(err);
  res.status(500).json({ error: "Server error" });
};
