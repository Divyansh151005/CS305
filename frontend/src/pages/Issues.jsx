import { useEffect, useState } from "react";
import Table from "../components/Table";

const API_BASE = "/api";

function Issues() {
  const [userId, setUserId] = useState("");
  const [bookId, setBookId] = useState("");
  const [issues, setIssues] = useState([]);
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);
  const [loadingIssue, setLoadingIssue] = useState(false);
  const [loadingReturn, setLoadingReturn] = useState(false);

  async function fetchIssues() {
    try {
      const res = await fetch(`${API_BASE}/issues`);

      if (!res.ok) {
        const text = await res.text();
        throw new Error(text || "Failed to fetch issues");
      }

      const data = await res.json();
      setIssues(data);
    } catch (error) {
      setMessage("Could not load issues");
      setIsError(true);
    }
  }

  useEffect(() => {
    fetchIssues();
  }, []);

  async function handleIssue() {
    setMessage("");
    setLoadingIssue(true);

    try {
      const res = await fetch(`${API_BASE}/issues/issue`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ user_id: Number(userId), book_id: Number(bookId) }),
      });
      const data = await res.json();

      if (!res.ok) {
        setMessage(data.error || "Issue failed");
        setIsError(true);
        return;
      }

      setMessage("Book issued successfully");
      setIsError(false);
      await fetchIssues();
    } catch (error) {
      setMessage("Server error");
      setIsError(true);
    } finally {
      setLoadingIssue(false);
    }
  }

  async function handleReturn() {
    setMessage("");
    setLoadingReturn(true);

    try {
      const res = await fetch(`${API_BASE}/issues/return`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ user_id: Number(userId), book_id: Number(bookId) }),
      });
      const data = await res.json();

      if (!res.ok) {
        setMessage(data.error || "Return failed");
        setIsError(true);
        return;
      }

      setMessage(`Book returned. Fine: Rs ${data.fine}`);
      setIsError(false);
      await fetchIssues();
    } catch (error) {
      setMessage("Server error");
      setIsError(true);
    } finally {
      setLoadingReturn(false);
    }
  }

  const disabledInputs = !userId || !bookId || Number(userId) <= 0 || Number(bookId) <= 0;

  return (
    <div className="space-y-4">
      <div className="rounded-xl bg-white p-4 shadow-md">
        <h2 className="mb-3 text-lg font-semibold text-slate-900">Issue / Return</h2>
        <div className="grid grid-cols-1 gap-2 md:grid-cols-2">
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
            disabled={disabledInputs || loadingIssue || loadingReturn}
            className="rounded-md bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300"
          >
            {loadingIssue ? "Issuing..." : "Issue Book"}
          </button>
          <button
            type="button"
            onClick={handleReturn}
            disabled={disabledInputs || loadingIssue || loadingReturn}
            className="rounded-md bg-emerald-600 px-4 py-2 font-medium text-white hover:bg-emerald-700 disabled:cursor-not-allowed disabled:bg-slate-300"
          >
            {loadingReturn ? "Returning..." : "Return Book"}
          </button>
        </div>
      </div>

      {message && (
        <p className={`rounded-md px-3 py-2 text-sm font-medium ${isError ? "bg-red-100 text-red-700" : "bg-green-100 text-green-700"}`}>
          {message}
        </p>
      )}

      <Table
        columns={[
          { key: "user_id", label: "User ID" },
          { key: "book_id", label: "Book ID" },
          {
            key: "issue_date",
            label: "Issue Date",
            render: (v) => new Date(v).toLocaleString(),
          },
          {
            key: "return_date",
            label: "Return Date",
            render: (v) => (v ? new Date(v).toLocaleString() : "Not returned"),
          },
          { key: "fine", label: "Fine (Rs)" },
        ]}
        rows={issues}
        emptyText="No issue records"
      />
    </div>
  );
}

export default Issues;
