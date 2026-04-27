const { pool } = require("./connection");

async function initDb() {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        name TEXT NOT NULL
      );
    `);
    console.log("users table ready");

    await pool.query(`
      CREATE TABLE IF NOT EXISTS books (
        id SERIAL PRIMARY KEY,
        title TEXT NOT NULL,
        author TEXT NOT NULL,
        available_copies INT NOT NULL
      );
    `);
    console.log("books table ready");

    await pool.query(`
      CREATE TABLE IF NOT EXISTS issues (
        id SERIAL PRIMARY KEY,
        user_id INT REFERENCES users(id),
        book_id INT REFERENCES books(id),
        issue_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        return_date TIMESTAMP NULL
      );
    `);
    console.log("issues table ready");

    console.log("Database setup complete");
  } catch (err) {
    console.error("Error while initializing database:", err.message);
    process.exitCode = 1;
  } finally {
    await pool.end();
  }
}

initDb();
