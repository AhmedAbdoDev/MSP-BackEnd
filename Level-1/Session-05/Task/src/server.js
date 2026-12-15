require("dotenv").config();

const app = require("./app");
const connectDB = require("./config/db");

const PORT = process.env.PORT || 3000;

const startServer = async () => {
  // TODO: Connect to the database before starting the server

  app.listen(PORT, () => {
    console.log(`Server is running: http://localhost:${PORT}`);
  });
};

startServer();
