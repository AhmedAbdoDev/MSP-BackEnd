require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const userRoutes = require("./routes/userRoutes");
const { notFound, errorHandler } = require("./middleware/userMiddleware");

const app = express();

app.use(express.json()); // fills req.body
app.use("/api/users", userRoutes);
app.use(notFound); // unknown route -> 404
app.use(errorHandler); // always last

const PORT = process.env.PORT || 3000;

async function start() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected");
    app.listen(PORT, () =>
      console.log(`Server running on http://localhost:${PORT}`),
    );
  } catch (err) {
    console.error("DB connection failed:", err.message);
    process.exit(1);
  }
}

start();
