const express = require('express');
const { pool } = require('./db');

const app = express();
app.use(express.json());

app.post('/users', async (request, response) => {
  const { name, email } = request.body;

  if (!name || !email) {
    return response.status(400).json({ error: 'Name and email are required' });
  }

  try {
    const result = await pool.query(
      'INSERT INTO users (name, email) VALUES ($1, $2) RETURNING id, name, email',
      [name, email]
    );

    return response.status(201).json(result.rows[0]);
  } catch (error) {
    if (error.code === '23505') {
      return response.status(409).json({ error: 'Email already exists' });
    }

    console.error(error);
    return response.status(500).json({ error: 'Unable to create user' });
  }
});

module.exports = app;
