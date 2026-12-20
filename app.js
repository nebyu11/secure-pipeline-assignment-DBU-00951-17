const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const _ = require('lodash');
const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
const db = new sqlite3.Database(':memory:');
db.run("CREATE TABLE users (id INTEGER, username TEXT)");
db.run("INSERT INTO users (id, username) VALUES (1, 'admin')");

// VULNERABILITY: SQL Injection via string concatenation
app.get('/user', (req, res) => {
  const userId = req.query.id;
  const query = "SELECT * FROM users WHERE id = " + userId;
  db.all(query, [], (err, rows) => {
    if (err) res.status(500).send("Database error");
    else res.json(rows);
  });
});

// VULNERABILITY: Prototype Pollution via lodash@4.17.15 (CVE-2020-8203)
app.get('/merge', (req, res) => {
  const result = _.merge({}, req.query);
  res.json(result);
});

app.listen(port, () => console.log(`App running on port ${port}`));
