const express = require("express");
const { issueBook, returnBook, getIssues } = require("../controllers/issuesController");

const router = express.Router();

router.get("/", getIssues);
router.post("/issue", issueBook);
router.post("/return", returnBook);

module.exports = router;
