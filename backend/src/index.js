// File: backend/src/index.js

const express = require("express");
const app = express();

app.use(express.json());

// Basic home route
app.get("/", (req, res) => {
  res.send("Loan Management System API is running ✅ - Phase 1 underway!");
});

// API health check route — frontend will use this to test the connection
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "API is connected ✅" });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
