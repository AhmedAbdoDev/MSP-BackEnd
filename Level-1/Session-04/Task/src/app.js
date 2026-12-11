const express = require("express");

const app = express();

app.use(express.json());

app.get("/api/health", (req, res) => {
  return res.status(200).json({
    success: true,
    message: "ok",
  });
});

//TODO: Mount the books router.

app.use((err, req, res, next) => {
  console.error(err);

  return res.status(500).json({
    success: false,
    message: "Unexpected error occured",
  });
});

module.exports = app;
