// Deliberately insecure code for CodeQL test findings. Do not use.
const express = require('express');
const mysql = require('mysql');
const { exec } = require('child_process');
const fs = require('fs');

const app = express();
const db = mysql.createConnection({ host: 'localhost', user: 'root', password: 'root' });

app.get('/user', (req, res) => {
  db.query("SELECT * FROM users WHERE id = '" + req.query.id + "'", (err, rows) => res.json(rows));
});

app.get('/run', (req, res) => {
  exec('ls ' + req.query.dir, (err, out) => res.send(out));
});

app.get('/hello', (req, res) => {
  res.send('<h1>Hello ' + req.query.name + '</h1>');
});

app.get('/file', (req, res) => {
  fs.readFile('/data/' + req.query.name, 'utf8', (err, data) => res.send(data));
});

app.get('/calc', (req, res) => {
  res.send(String(eval(req.query.expr)));
});

app.get('/go', (req, res) => {
  res.redirect(req.query.url);
});

app.listen(3000);
