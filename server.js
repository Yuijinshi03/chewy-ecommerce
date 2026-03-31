// server.js
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const path = require("path");         // ← ADD THIS


const pool = require("./server/config/db");

const authRoutes = require("./server/routes/authRoutes");
const productRoutes = require("./server/routes/productRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Serve uploaded images as static files
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);

// Test route
app.get("/", (req, res) => res.send("API is running..."));

const PORT = process.env.PORT || 5000;

app.listen(PORT, async () => {
    try {
        await pool.connect();
        console.log(`Server running on port ${PORT} and DB connected`);
    } catch (err) {
        console.error("DB connection error:", err);
    }
});