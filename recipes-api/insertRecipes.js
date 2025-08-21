const fs = require('fs');
const pool = require('./db');

const data = JSON.parse(fs.readFileSync('US_recipes.json'));

async function insertRecipes() {
  for (let recipe of data) {
    const { cuisine, title, rating, prep_time, cook_time, total_time, description, nutrients, serves } = recipe;

    await pool.query(
      `INSERT INTO recipes (cuisine, title, rating, prep_time, cook_time, total_time, description, nutrients, serves)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)`,
      [
        cuisine || null,
        title || null,
        isNaN(rating) ? null : rating,
        isNaN(prep_time) ? null : prep_time,
        isNaN(cook_time) ? null : cook_time,
        isNaN(total_time) ? null : total_time,
        description || null,
        nutrients || null,
        serves || null
      ]
    );
  }
  console.log('Data inserted successfully');
  pool.end();
}

insertRecipes();
