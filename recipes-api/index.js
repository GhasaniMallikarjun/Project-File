
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const pool = require('./db'); 

const app = express();
const PORT = 5000;

app.use(cors());
app.use(bodyParser.json());





app.get('/api/recipes', async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const offset = (page - 1) * limit;

    const recipesResult = await pool.query(
      `SELECT * FROM recipes 
       ORDER BY rating DESC NULLS LAST
       LIMIT $1 OFFSET $2`,
      [limit, offset]
    );

    const countResult = await pool.query(`SELECT COUNT(*) FROM recipes`);
    const total = parseInt(countResult.rows[0].count);

    res.json({
      page,
      limit,
      total,
      data: recipesResult.rows
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: 'Server error' });
  }
});



app.get('/api/recipes/search', async (req, res) => {
  try {
    const { title, cuisine, rating, total_time, calories } = req.query;

    let query = `SELECT * FROM recipes WHERE 1=1`;
    let values = [];
    let idx = 1;

    if (title) {
      query += ` AND title ILIKE $${idx++}`;
      values.push(`%${title}%`);
    }

    if (cuisine) {
      query += ` AND cuisine = $${idx++}`;
      values.push(cuisine);
    }

    if (rating) {
      const match = rating.match(/(>=|<=|=)([\d.]+)/);
      if (match) {
        const operator = match[1];
        const value = parseFloat(match[2]);
        query += ` AND rating ${operator} $${idx++}`;
        values.push(value);
      }
    }

    if (total_time) {
      const match = total_time.match(/(>=|<=|=)(\d+)/);
      if (match) {
        const operator = match[1];
        const value = parseInt(match[2]);
        query += ` AND total_time ${operator} $${idx++}`;
        values.push(value);
      }
    }

    if (calories) {
      const match = calories.match(/(>=|<=|=)(\d+)/);
      if (match) {
        const operator = match[1];
        const value = parseInt(match[2]);
        query += ` AND (nutrients->>'calories')::int ${operator} $${idx++}`;
        values.push(value);
      }
    }

    query += ` ORDER BY rating DESC NULLS LAST`;

    const result = await pool.query(query, values);

    res.json({ data: result.rows });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: 'Server error' });
  }
});





app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
