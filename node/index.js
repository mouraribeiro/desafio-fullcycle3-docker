const express = require('express');
const mysql = require('mysql2/promise');

const app = express();

const NAMES = [
  'Miguel', 'Arthur', 'Gael', 'Heitor', 'Theo',
  'Davi', 'Gabriel', 'Bernardo', 'Samuel', 'João',
  'Pedro', 'Lucas', 'Matheus', 'Rafael', 'Guilherme',
  'Felipe', 'Enzo', 'Leonardo', 'Gustavo', 'Henrique',
  'Maria', 'Helena', 'Alice', 'Laura', 'Sophia',
  'Valentina', 'Heloísa', 'Júlia', 'Isabella', 'Lorena',
  'Manuela', 'Lívia', 'Cecília', 'Beatriz', 'Ana',
  'Mariana', 'Clara', 'Emanuelly', 'Isadora', 'Yasmin',
];
async function connect() {
  const config = {
    host: process.env.DB_HOST || 'db',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || 'root',
    database: process.env.DB_NAME || 'fullcycle',
  };

  for (let i = 0; i < 20; i++) {
    try {
      const conn = await mysql.createConnection(config);
      console.log('Connected to MySQL');
      return conn;
    } catch {
      console.log(`MySQL not ready, retrying... (${i + 1}/20)`);
      await new Promise((r) => setTimeout(r, 3000));
    }
  }
  throw new Error('Could not connect to MySQL after 20 attempts');
}

let db;

async function init() {
  db = await connect();
  await db.query(`
    CREATE TABLE IF NOT EXISTS people (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(255) NOT NULL
    )
  `);
  console.log('Table ready');
}

app.get('/', async (req, res) => {
  const name = NAMES[Math.floor(Math.random() * NAMES.length)];
  await db.query('INSERT INTO people (name) VALUES (?)', [name]);

  const [rows] = await db.query('SELECT name FROM people ORDER BY id');
  const items = rows.map((r) => `<li>${r.name}</li>`).join('\n        ');

  res.send(`<!DOCTYPE html>
<html>
<body>
  <h1>Full Cycle Rocks!</h1>
  <ul>
    ${items}
  </ul>
</body>
</html>`);
});

init().then(() => {
  app.listen(3000, () => console.log('App running on port 3000'));
});
