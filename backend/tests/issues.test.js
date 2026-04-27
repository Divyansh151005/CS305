const {
  calculateFine,
  issueBookLogic,
  returnBookLogic,
} = require("../controllers/issuesController");

function createMockClient() {
  const state = {
    users: [{ id: 1, name: "Rahul" }],
    books: [{ id: 1, title: "Clean Code", author: "Robert Martin", available_copies: 3 }],
    issues: [],
  };

  return {
    state,
    async query(sql, params = []) {
      const text = sql.trim();

      if (text === "SELECT id FROM users WHERE id = $1") {
        const user = state.users.find((u) => u.id === params[0]);
        return { rows: user ? [{ id: user.id }] : [] };
      }

      if (text === "SELECT id, available_copies FROM books WHERE id = $1") {
        const book = state.books.find((b) => b.id === params[0]);
        return { rows: book ? [{ id: book.id, available_copies: book.available_copies }] : [] };
      }

      if (text.startsWith("INSERT INTO issues")) {
        const issue = {
          id: state.issues.length + 1,
          user_id: params[0],
          book_id: params[1],
          issue_date: new Date("2026-04-01T00:00:00.000Z"),
          return_date: null,
        };
        state.issues.push(issue);
        return { rows: [issue] };
      }

      if (text === "UPDATE books SET available_copies = available_copies - 1 WHERE id = $1") {
        const book = state.books.find((b) => b.id === params[0]);
        if (book) book.available_copies -= 1;
        return { rows: [] };
      }

      if (text.includes("WHERE user_id = $1 AND book_id = $2 AND return_date IS NULL")) {
        const issue = state.issues.find(
          (i) => i.user_id === params[0] && i.book_id === params[1] && i.return_date === null
        );
        return { rows: issue ? [issue] : [] };
      }

      if (text === "UPDATE issues SET return_date = NOW() WHERE id = $1 RETURNING *") {
        const issue = state.issues.find((i) => i.id === params[0]);
        issue.return_date = new Date("2026-04-10T00:00:00.000Z");
        return { rows: [issue] };
      }

      if (text === "UPDATE books SET available_copies = available_copies + 1 WHERE id = $1") {
        const book = state.books.find((b) => b.id === params[0]);
        if (book) book.available_copies += 1;
        return { rows: [] };
      }

      return { rows: [] };
    },
  };
}

describe("issues logic", () => {
  test("issue logic inserts issue and decreases copies", async () => {
    const client = createMockClient();
    const result = await issueBookLogic(client, 1, 1);

    expect(result.error).toBeUndefined();
    expect(client.state.issues.length).toBe(1);
    expect(client.state.books[0].available_copies).toBe(2);
  });

  test("return logic updates return_date and increases copies", async () => {
    const client = createMockClient();
    await issueBookLogic(client, 1, 1);

    const result = await returnBookLogic(client, 1, 1);

    expect(result.error).toBeUndefined();
    expect(result.issue.return_date).not.toBeNull();
    expect(client.state.books[0].available_copies).toBe(3);
  });
});

describe("fine calculation", () => {
  test("fine is 0 within 7 days", () => {
    const issueDate = "2026-04-01T00:00:00.000Z";
    const returnDate = "2026-04-06T00:00:00.000Z";
    const result = calculateFine(issueDate, returnDate);

    expect(result.fine).toBe(0);
  });

  test("fine is correct after 7 days", () => {
    const issueDate = "2026-04-01T00:00:00.000Z";
    const returnDate = "2026-04-10T00:00:00.000Z";
    const result = calculateFine(issueDate, returnDate);

    expect(result.days).toBe(9);
    expect(result.fine).toBe(4);
  });
});
