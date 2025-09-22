const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const db = require("./db");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Test API
app.get("/api/test", (req, res) => {
  res.json({ message: "API is working!" });
});

// Add a fund
app.post("/api/funds", (req, res) => {
  const { name, amount } = req.body;
  const sql = "INSERT INTO funds (name, amount) VALUES (?, ?)";
  db.query(sql, [name, amount], (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: "Fund added", id: result.insertId });
  });
});

// Get all funds
app.get("/api/funds", (req, res) => {
  db.query("SELECT * FROM funds", (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
