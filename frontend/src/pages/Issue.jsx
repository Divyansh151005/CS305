import { useState } from "react";

const API_BASE = "/api";

function Issue() {
  const [userId, setUserId] = useState("");
  const [bookId, setBookId] = useState("");
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);

  async function handleIssue() {
    setMessage("");

    try {
      const res = await fetch(`${API_BASE}/issues/issue`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          user_id: Number(userId),
          book_id: Number(bookId),
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setMessage(data.error || "Issue failed");
        setIsError(true);
        return;
      }

      setMessage("Book issued successfully");
      setIsError(false);
    } catch (error) {
      setMessage("Server error");
      setIsError(true);
    }
  }

  async function handleReturn() {
    setMessage("");

    try {
      const res = await fetch(`${API_BASE}/issues/return`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          user_id: Number(userId),
          book_id: Number(bookId),
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setMessage(data.error || "Return failed");
        setIsError(true);
        return;
      }

      setMessage(`Book returned. Fine: Rs ${data.fine}`);
      setIsError(false);
    } catch (error) {
      setMessage("Server error");
      setIsError(true);
    }
  }

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <h2 className="mb-4 text-xl font-semibold text-slate-900">Issue / Return</h2>

      <div className="mb-4 grid grid-cols-1 gap-2 md:grid-cols-2">
        <input
          type="number"
          placeholder="User ID"
          value={userId}
          onChange={(e) => setUserId(e.target.value)}
          className="rounded-md border border-slate-300 px-3 py-2 outline-none focus:border-blue-500"
        />
        <input
          type="number"
          placeholder="Book ID"
          value={bookId}
          onChange={(e) => setBookId(e.target.value)}
          className="rounded-md border border-slate-300 px-3 py-2 outline-none focus:border-blue-500"
        />
        <button
          type="button"
          onClick={handleIssue}
          disabled={!userId || !bookId || Number(userId) <= 0 || Number(bookId) <= 0}
          className="rounded-md bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300"
        >
          Issue
        </button>
        <button
          type="button"
          onClick={handleReturn}
          disabled={!userId || !bookId || Number(userId) <= 0 || Number(bookId) <= 0}
          className="rounded-md bg-emerald-600 px-4 py-2 font-medium text-white hover:bg-emerald-700 disabled:cursor-not-allowed disabled:bg-slate-300"
        >
          Return
        </button>
      </div>

      {message && (
        <p
          className={`rounded-md px-3 py-2 text-sm font-medium ${
            isError ? "bg-red-100 text-red-700" : "bg-green-100 text-green-700"
          }`}
        >
          {message}
        </p>
      )}
    </div>
  );
}

export default Issue;
