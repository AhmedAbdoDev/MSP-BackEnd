const express = require("express");

const app = express();

app.use(express.json());

app.get("/api/health", (req, res) => {
  return res.status(200).json({
    success: true,
    message: "ok",
  });
});

module.exports = app;
