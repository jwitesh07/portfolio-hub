const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("../db");
const authRoutes = require("../routes/auth");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api", authRoutes);

connectDB();

module.exports = app;
