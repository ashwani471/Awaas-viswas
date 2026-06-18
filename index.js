require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const authRoutes = require("./routes/AuthRoutes");

const { log } = require("./utility/AppUtils");
const port = 8080;
const app = express();

app.use(express.json());
app.use(
  cors({
    credentials: true,
    origin: ["http://localhost:5173"],
  }),
);

const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) {
  throw new Error("DATABASE_URL is not set. Add it to your .env file.");
}

mongoose
  .connect(databaseUrl)
  .then(() => log("MongoDB connection established successfully"))
  .catch((error) => log(`MongoDB connection failed: ${error.message}`));

app.use("/api/v1/auth", authRoutes);

app.listen(port, () => log(`App started at port ${port}`));
