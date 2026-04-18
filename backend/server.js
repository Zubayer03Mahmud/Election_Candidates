const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/candidates', (req, res) => {
  const query = 'SELECT * FROM candidates';
  db.query(query, (err, results) => {
    if (err) {
      return res.status(500).json({ error: 'Database query failed' });
    }
    res.json(results);
  });
});

// POST method - Create a new candidate
app.post('/candidates', (req, res) => {
  const { name, party, age } = req.body;

  if (!name || !party) {
    return res.status(400).json({ error: 'Name and party are required' });
  }

  const query = 'INSERT INTO candidates (name, party, age) VALUES (?, ?, ?)';
  db.query(query, [name, party, age || 0], (err, results) => {
    if (err) {
      return res.status(500).json({ error: 'Failed to create candidate' });
    }
    res.status(201).json({
      id: results.insertId,
      name,
      party,
      age: age || 0,
      message: 'Candidate created successfully',
    });
  });
});

// PUT method - Update an existing candidate
app.put('/candidates/:id', (req, res) => {
  const { id } = req.params;
  const { name, party, age } = req.body;

  if (!name || !party) {
    return res.status(400).json({ error: 'Name and party are required' });
  }

  const query =
    'UPDATE candidates SET name = ?, party = ?, age = ? WHERE id = ?';
  db.query(query, [name, party, age, id], (err, results) => {
    if (err) {
      return res.status(500).json({ error: 'Failed to update candidate' });
    }
    if (results.affectedRows === 0) {
      return res.status(404).json({ error: 'Candidate not found' });
    }
    res.json({
      id,
      name,
      party,
      age,
      message: 'Candidate updated successfully',
    });
  });
});

// DELETE method - Delete a candidate
app.delete('/candidates/:id', (req, res) => {
  const { id } = req.params;

  const query = 'DELETE FROM candidates WHERE id = ?';
  db.query(query, [id], (err, results) => {
    if (err) {
      return res.status(500).json({ error: 'Failed to delete candidate' });
    }
    if (results.affectedRows === 0) {
      return res.status(404).json({ error: 'Candidate not found' });
    }
    res.json({
      id,
      message: 'Candidate deleted successfully',
    });
  });
});

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:3000/candidates`);
});

//module.exports = app;
