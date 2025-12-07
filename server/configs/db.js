// db.js
import Database from "better-sqlite3";

const db = new Database("app.db", { verbose: console.log }); // optional logging
export default db;
/*
db.prepare("INSERT INTO users (username) VALUES (?)")
  .run("keira");
  const users = db.prepare("SELECT * FROM users").all();
console.log(users);
try {
  db.prepare("INSERT INTO users (username) VALUES (?)").run("keira");
} catch (err) {
  console.error("Username already exists.");
}
  import express from "express";
import db from "./db.js";

const app = express();
app.use(express.json());

// Create user
app.post("/users", (req, res) => {
  const { username } = req.body;

  try {
    const result = db
      .prepare("INSERT INTO users (username) VALUES (?)")
      .run(username);

    res.json({ id: result.lastInsertRowid, username });
  } catch (err) {
    res.status(400).json({ error: "username_taken" });
  }
});

// Get all users
app.get("/users", (req, res) => {
  const users = db.prepare("SELECT * FROM users").all();
  res.json(users);
});

app.listen(3000, () => console.log("Server running on port 3000"));
*/ 