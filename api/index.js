const dotenv = require("dotenv");
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

dotenv.config();

const routes = require("../routes/contact");

const app = express();

app.use(cors({ origin: "*" }));
app.use(express.json());

// MongoDB connection caching (IMPORTANT for Vercel)
let isConnected = false;

async function connectDB() {
  if (isConnected) return;
  await mongoose.connect(process.env.DB_URL);
  isConnected = true;
  console.log("MongoDB connected");
}

app.use(async (req, res, next) => {
  await connectDB();
  next();
});

app.use("/", routes);

// 🚫 NO app.listen() on Vercel
module.exports = app;
