// -------------------- IMPORTS --------------------
const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const bcrypt = require("bcrypt");

const app = express();
const PORT = 3000;

// -------------------- MIDDLEWARE --------------------
app.use(cors());
app.use(express.json());

// -------------------- DATABASE --------------------
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "", // put your MySQL root password here
  database: "devices_db",
  port: 3307 // change if your MySQL uses another port
});

db.connect((err) => {
  if (err) {
    console.error("Database connection failed:", err);
  } else {
    console.log("Connected to MySQL database");
  }
});

// -------------------- ROUTES --------------------

// Test server
app.get("/", (req, res) => {
  res.send("Server is running");
});

// -------------------- REGISTER --------------------
app.post("/register", async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ message: "All fields are required" });
  }

  try {
    db.query("SELECT * FROM users WHERE email = ?", [email], async (err, results) => {
      if (err) return res.status(500).json({ message: err.message });

      if (results.length > 0) {
        return res.status(409).json({ message: "Email already registered" });
      }

      const hashedPassword = await bcrypt.hash(password, 10);

      db.query(
        "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
        [name, email, hashedPassword],
        (err, result) => {
          if (err) return res.status(500).json({ message: err.message });
          res.json({ message: "User registered successfully", userId: result.insertId });
        }
      );
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// -------------------- LOGIN --------------------
app.post("/login", (req, res) => {
  const { email, password } = req.body;

  if (!email || !password)
    return res.status(400).json({ message: "Email and password required" });

  try {
    db.query("SELECT * FROM users WHERE email = ?", [email], async (err, results) => {
      if (err) return res.status(500).json({ message: err.message });

      if (results.length === 0)
        return res.status(401).json({ message: "Invalid email or password" });

      const user = results[0];

      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch)
        return res.status(401).json({ message: "Invalid email or password" });

      res.json({
        message: "Login successful",
        userId: user.id,
        name: user.name,
        email: user.email
      });
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// -------------------- BOUGHT DEVICES --------------------

// Add a bought device
app.post("/bought-devices", (req, res) => {
  const { user_id, device_id, quantity } = req.body;

  if (!user_id || !device_id)
    return res.status(400).json({ message: "user_id and device_id are required" });

  const qty = quantity || 1;

  db.query(
    "INSERT INTO bought_devices (user_id, device_id, quantity) VALUES (?, ?, ?)",
    [user_id, device_id, qty],
    (err, result) => {
      if (err) return res.status(500).json({ message: err.message });
      res.json({ message: "Device added to bought list", id: result.insertId });
    }
  );
});

// Update quantity
app.put("/bought-devices/:id", (req, res) => {
  const { id } = req.params;
  const { quantity } = req.body;

  if (!quantity)
    return res.status(400).json({ message: "quantity is required" });

  db.query(
    "UPDATE bought_devices SET quantity = ? WHERE id = ?",
    [quantity, id],
    (err, result) => {
      if (err) return res.status(500).json({ message: err.message });
      if (result.affectedRows === 0)
        return res.status(404).json({ message: "Bought device not found" });
      res.json({ message: "Quantity updated successfully" });
    }
  );
});

// Delete a bought device
app.delete("/bought-devices/:id", (req, res) => {
  const { id } = req.params;

  db.query(
    "DELETE FROM bought_devices WHERE id = ?",
    [id],
    (err, result) => {
      if (err) return res.status(500).json({ message: err.message });
      if (result.affectedRows === 0)
        return res.status(404).json({ message: "Bought device not found" });
      res.json({ message: "Bought device deleted successfully" });
    }
  );
});

// Get all bought devices for a user
app.get("/bought-devices/:user_id", (req, res) => {
  const { user_id } = req.params;

  db.query(
    `SELECT bd.id, bd.quantity, d.name, d.category, d.price 
     FROM bought_devices bd 
     JOIN devices d ON bd.device_id = d.id 
     WHERE bd.user_id = ?`,
    [user_id],
    (err, results) => {
      if (err) return res.status(500).json({ message: err.message });
      res.json(results);
    }
  );
});

// -------------------- START SERVER --------------------
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
s