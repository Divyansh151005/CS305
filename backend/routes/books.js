const express = require("express");
const { createBook, getBooks, searchBooks } = require("../controllers/booksController");

const router = express.Router();

router.post("/", createBook);
router.get("/", getBooks);
router.get("/search", searchBooks);

module.exports = router;
