const express = require("express");
const bookRoutes = require("./routes/book.route");
const userRoutes = require("./routes/user.route");
const { notFound, errorHandler } = require("./middleware/error.middleware");

const app = express();

app.use(express.json());

app.get("/api/health", (req, res) => {
  return res.status(200).json({
    success: true,
    message: "ok",
  });
});

app.use("/api/books", bookRoutes);
app.use("/api/users", userRoutes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
