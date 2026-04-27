const express = require("express");
require("dotenv").config();
const { testConnection } = require("./db/connection");
const usersRoutes = require("./routes/users");
const booksRoutes = require("./routes/books");
const issuesRoutes = require("./routes/issues");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "SPB Library API is running" });
});

app.use("/users", usersRoutes);
app.use("/books", booksRoutes);
app.use("/issues", issuesRoutes);

app.get("/health", async (req, res) => {
  try {
    const dbTime = await testConnection();
    res.json({ ok: true, database: "connected", serverTime: new Date().toISOString(), dbTime });
  } catch (err) {
    console.error(err);
    res.status(500).json({ ok: false, error: "Database connection failed" });
  }
});

async function start() {
  try {
    await testConnection();
    console.log("PostgreSQL: connected");
  } catch (err) {
    console.error("PostgreSQL: failed to connect");
    console.error(err.message);
    process.exit(1);
  }

  app.listen(PORT, () => {
    console.log(`Server on http://localhost:${PORT}`);
  });
}

start();
