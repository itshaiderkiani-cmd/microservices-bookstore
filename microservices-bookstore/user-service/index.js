require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const mysql = require('mysql2/promise');
const bcrypt = require('bcrypt');

const app = express();
app.use(bodyParser.json());

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || 'example',
  database: process.env.DB_NAME || 'userdb',
  waitForConnections: true,
  connectionLimit: 10
});

(async function init(){
  try {
    const conn = await pool.getConnection();
    await conn.query(`
      CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(100),
        email VARCHAR(150) UNIQUE,
        password VARCHAR(255)
      );
    `);
    conn.release();
  } catch (e) {
    console.error('DB init error', e.message);
  }
})();

app.post('/signup', async (req, res) => {
  const { name, email, password } = req.body;
  if (!email || !password) return res.status(400).json({ error: 'email & password required' });
  const hashed = await bcrypt.hash(password, 10);
  try {
    const [result] = await pool.query('INSERT INTO users (name,email,password) VALUES (?,?,?)', [name,email,hashed]);
    res.status(201).json({ id: result.insertId, email });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.post('/login', async (req,res)=>{
  const { email, password } = req.body;
  const [rows] = await pool.query('SELECT * FROM users WHERE email = ?', [email]);
  const user = rows[0];
  if (!user) return res.status(401).json({ error: 'invalid credentials' });
  const match = await bcrypt.compare(password, user.password);
  if (!match) return res.status(401).json({ error: 'invalid credentials' });
  res.json({ id: user.id, email: user.email, name: user.name });
});

app.get('/profile/:id', async (req,res)=>{
  const id = req.params.id;
  const [rows] = await pool.query('SELECT id, name, email FROM users WHERE id = ?', [id]);
  if (!rows[0]) return res.status(404).json({ error: 'not found' });
  res.json(rows[0]);
});

const port = process.env.PORT || 3000;
app.listen(port, ()=>console.log(`User service running on ${port}`));

module.exports = app;
