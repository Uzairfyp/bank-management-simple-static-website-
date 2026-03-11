const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const atmRoutes = require("./routes/atmRoute");

const app = express();

// Enable CORS
app.use(cors());

// Middleware
app.use(express.json());
app.use(express.static("public"));

// Connect to MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/atm")
.then(() => console.log("MongoDB connected"))
.catch(err => console.log("MongoDB connection error:", err));

// Routes
app.use("/api", atmRoutes);

// Start server
app.listen(3000, () => {
console.log("Server running on http://localhost:3000");
});