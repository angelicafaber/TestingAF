const childProcess = require('child_process');
const crypto = require('crypto');
const express = require('express');
const fs = require('fs');
const path = require('path');
const sqlite3 = require('sqlite3').verbose();

const app = express();
const db = new sqlite3.Database(':memory:');

db.serialize(() => {
  db.run('CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT, role TEXT)');
  db.run("INSERT INTO users (name, role) VALUES ('alice', 'admin')");
  db.run("INSERT INTO users (name, role) VALUES ('bob', 'reader')");
});

app.get('/', (request, response) => {
  response.send(`
    <h1>TestingAF Code Scanning Sample</h1>
    <ul>
      <li><a href="/hello?name=Angelica">/hello?name=Angelica</a></li>
      <li><a href="/user?name=alice">/user?name=alice</a></li>
      <li><a href="/read?file=note.txt">/read?file=note.txt</a></li>
      <li><a href="/list?dir=.">/list?dir=.</a></li>
      <li><a href="/token">/token</a></li>
    </ul>
  `);
});

app.get('/hello', (request, response) => {
  const name = request.query.name || 'friend';
  response.send(`<h2>Hello ${name}</h2>`);
});

app.get('/user', (request, response) => {
  const name = request.query.name || '';
  const query = "SELECT id, name, role FROM users WHERE name = '" + name + "'";

  db.get(query, (error, row) => {
    if (error) {
      response.status(500).json({ error: error.message });
      return;
    }

    response.json(row || {});
  });
});

app.get('/read', (request, response) => {
  const requestedFile = request.query.file || 'note.txt';
  const filePath = path.join(__dirname, 'public', requestedFile);

  fs.readFile(filePath, 'utf8', (error, contents) => {
    if (error) {
      response.status(404).send('File not found');
      return;
    }

    response.type('text/plain').send(contents);
  });
});

app.get('/list', (request, response) => {
  const directory = request.query.dir || '.';

  childProcess.exec('ls ' + directory, (error, stdout, stderr) => {
    if (error) {
      response.status(500).send(stderr || error.message);
      return;
    }

    response.type('text/plain').send(stdout);
  });
});

app.get('/token', (request, response) => {
  const token = Math.random().toString(36).slice(2);
  const weakId = crypto.createHash('md5').update(token).digest('hex');

  response.json({ token, weakId });
});

app.listen(3000, () => {
  console.log('Code scanning sample listening on port 3000');
});
