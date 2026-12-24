require("dotenv").config(); // loads the .env values
const { Pool } = require("pg");

const pool = new Pool({
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  host: process.env.DB_HOST || "localhost",
  port: process.env.DB_PORT || 5432,
});

async function getAllProjects() {
  const result = await pool.query("SELECT * FROM projects ORDER BY id");
  return result.rows; // an array of objects
}

module.exports = { pool, getAllProjects };