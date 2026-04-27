const { pool } = require("../db/connection");

async function createBook(req, res) {
  try {
    const { title, author, available_copies } = req.body;

    if (!title || !title.trim() || !author || !author.trim() || available_copies === undefined) {
      return res.status(400).json({ error: "title, author, available_copies are required" });
    }

    const copies = Number(available_copies);
    if (Number.isNaN(copies) || copies < 0) {
      return res.status(400).json({ error: "available_copies must be a non-negative number" });
    }

    const result = await pool.query(
      "INSERT INTO books (title, author, available_copies) VALUES ($1, $2, $3) RETURNING *",
      [title.trim(), author.trim(), copies]
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to create book" });
  }
}

async function getBooks(req, res) {
  try {
    const result = await pool.query("SELECT * FROM books ORDER BY id");
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch books" });
  }
}

async function searchBooks(req, res) {
  try {
    const q = (req.query.q || "").trim();

    if (!q) {
      return res.json([]);
    }

    const result = await pool.query(
      "SELECT * FROM books WHERE title ILIKE $1 ORDER BY id",
      [`%${q}%`]
    );

    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to search books" });
  }
}

module.exports = { createBook, getBooks, searchBooks };
