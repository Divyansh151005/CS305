const { pool } = require("../db/connection");

function calculateFine(issueDate, returnDate) {
  const diffMs = new Date(returnDate) - new Date(issueDate);
  const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (days <= 7) {
    return { days, fine: 0 };
  }

  return { days, fine: (days - 7) * 2 };
}

async function issueBookLogic(client, userId, bookId) {
  const userResult = await client.query("SELECT id FROM users WHERE id = $1", [userId]);
  if (userResult.rows.length === 0) {
    return { error: "User not found", status: 404 };
  }

  const bookResult = await client.query("SELECT id, available_copies FROM books WHERE id = $1", [bookId]);
  if (bookResult.rows.length === 0) {
    return { error: "Book not found", status: 404 };
  }

  if (bookResult.rows[0].available_copies <= 0) {
    return { error: "No copies available", status: 400 };
  }

  const issueResult = await client.query(
    "INSERT INTO issues (user_id, book_id) VALUES ($1, $2) RETURNING *",
    [userId, bookId]
  );

  await client.query("UPDATE books SET available_copies = available_copies - 1 WHERE id = $1", [bookId]);

  return { issue: issueResult.rows[0] };
}

async function returnBookLogic(client, userId, bookId) {
  const issueResult = await client.query(
    `SELECT * FROM issues
     WHERE user_id = $1 AND book_id = $2 AND return_date IS NULL
     ORDER BY issue_date ASC
     LIMIT 1`,
    [userId, bookId]
  );

  if (issueResult.rows.length === 0) {
    return { error: "No active issue found for this user and book", status: 404 };
  }

  const issue = issueResult.rows[0];

  const updatedResult = await client.query(
    "UPDATE issues SET return_date = NOW() WHERE id = $1 RETURNING *",
    [issue.id]
  );

  await client.query("UPDATE books SET available_copies = available_copies + 1 WHERE id = $1", [bookId]);

  const returnedIssue = updatedResult.rows[0];
  const { days, fine } = calculateFine(returnedIssue.issue_date, returnedIssue.return_date);

  return { issue: returnedIssue, days, fine };
}

async function issueBook(req, res) {
  const client = await pool.connect();

  try {
    const { user_id, book_id } = req.body;

    const userId = Number(user_id);
    const bookId = Number(book_id);

    if (!Number.isInteger(userId) || !Number.isInteger(bookId) || userId <= 0 || bookId <= 0) {
      return res.status(400).json({ error: "user_id and book_id must be valid positive integers" });
    }

    await client.query("BEGIN");

    const result = await issueBookLogic(client, userId, bookId);
    if (result.error) {
      await client.query("ROLLBACK");
      return res.status(result.status).json({ error: result.error });
    }

    await client.query("COMMIT");

    res.status(201).json({
      message: "Book issued successfully",
      issue: result.issue,
    });
  } catch (err) {
    await client.query("ROLLBACK");
    console.error(err);
    res.status(500).json({ error: "Failed to issue book" });
  } finally {
    client.release();
  }
}

async function returnBook(req, res) {
  const client = await pool.connect();

  try {
    const { user_id, book_id } = req.body;

    const userId = Number(user_id);
    const bookId = Number(book_id);

    if (!Number.isInteger(userId) || !Number.isInteger(bookId) || userId <= 0 || bookId <= 0) {
      return res.status(400).json({ error: "user_id and book_id must be valid positive integers" });
    }

    await client.query("BEGIN");

    const result = await returnBookLogic(client, userId, bookId);
    if (result.error) {
      await client.query("ROLLBACK");
      return res.status(result.status).json({ error: result.error });
    }

    await client.query("COMMIT");

    res.json({
      message: "Book returned successfully",
      issue: result.issue,
      days_kept: result.days,
      fine: result.fine,
    });
  } catch (err) {
    await client.query("ROLLBACK");
    console.error(err);
    res.status(500).json({ error: "Failed to return book" });
  } finally {
    client.release();
  }
}

async function getIssues(req, res) {
  try {
    const result = await pool.query(
      `SELECT
        i.id,
        i.user_id,
        i.book_id,
        i.issue_date,
        i.return_date
      FROM issues i
      ORDER BY i.id DESC`
    );

    const issuesWithFine = result.rows.map((issue) => {
      if (!issue.return_date) {
        return { ...issue, fine: 0 };
      }
      return { ...issue, fine: calculateFine(issue.issue_date, issue.return_date).fine };
    });

    res.json(issuesWithFine);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch issues" });
  }
}

module.exports = { issueBook, returnBook, getIssues, calculateFine, issueBookLogic, returnBookLogic };
