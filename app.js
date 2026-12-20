const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const _ = require('lodash');
const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
const db = new sqlite3.Database(':memory:');
db.run("CREATE TABLE users (id INTEGER, username TEXT)");
db.run("INSERT INTO users (id, username) VALUES (1, 'admin')");

// FIXED: Parameterized query prevents SQL Injection (CWE-89)
app.get('/user', (req, res) => {
  const userId = req.query.id;
  db.all("SELECT * FROM users WHERE id = ?", [userId], (err, rows) => {
    if (err) res.status(500).send("Database error");
    else res.json(rows);
  });
});

// FIXED: lodash upgraded to patched version >= 4.17.21 + safe clone
app.get('/merge', (req, res) => {
  const result = Object.assign({}, req.query);
  res.json(result);
});

app.listen(port, () => console.log(`App running on port ${port}`));
