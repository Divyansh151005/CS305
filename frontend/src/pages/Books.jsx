import { useEffect, useState } from "react";
import Table from "../components/Table";

const API_BASE = "/api";

function Books() {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [copies, setCopies] = useState("");
  const [books, setBooks] = useState([]);
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);
  const [loading, setLoading] = useState(false);

  async function fetchBooks() {
    try {
      const res = await fetch(`${API_BASE}/books`);
      const data = await res.json();
      setBooks(data);
    } catch (error) {
      setMessage("Could not load books");
      setIsError(true);
    }
  }

  async function addBook(e) {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      const res = await fetch(`${API_BASE}/books`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          author,
          available_copies: Number(copies),
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setMessage(data.error || "Failed to add book");
        setIsError(true);
        return;
      }

      setTitle("");
      setAuthor("");
      setCopies("");
      setMessage("Book added");
      setIsError(false);
      await fetchBooks();
    } catch (error) {
      setMessage("Server error");
      setIsError(true);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchBooks();
  }, []);

  return (
    <div className="space-y-4">
      <div className="rounded-xl bg-white p-4 shadow-md">
        <h2 className="mb-3 text-lg font-semibold text-slate-900">Add Book</h2>
        <form onSubmit={addBook} className="grid grid-cols-1 gap-2 md:grid-cols-2">
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="rounded-md border border-slate-300 px-3 py-2 outline-none focus:border-blue-500"
        />
        <input
          type="text"
          placeholder="Author"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          className="rounded-md border border-slate-300 px-3 py-2 outline-none focus:border-blue-500"
        />
        <input
          type="number"
          placeholder="Copies"
          value={copies}
          onChange={(e) => setCopies(e.target.value)}
          className="rounded-md border border-slate-300 px-3 py-2 outline-none focus:border-blue-500"
        />
        <button
          type="submit"
          disabled={!title.trim() || !author.trim() || copies === "" || Number(copies) < 0 || loading}
          className="rounded-md bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300"
        >
          {loading ? "Adding..." : "Add Book"}
        </button>
        </form>
      </div>

      {message && (
        <p
          className={`mb-4 rounded-md px-3 py-2 text-sm font-medium ${
            isError ? "bg-red-100 text-red-700" : "bg-green-100 text-green-700"
          }`}
        >
          {message}
        </p>
      )}

      <Table
        columns={[
          { key: "id", label: "ID" },
          { key: "title", label: "Title" },
          { key: "author", label: "Author" },
          { key: "available_copies", label: "Copies" },
          {
            key: "status",
            label: "Status",
            render: (_, row) => {
              const copiesCount = Number(row.available_copies);
              let cls = "bg-green-100 text-green-700";
              let text = "Available";
              if (copiesCount <= 0) {
                cls = "bg-red-100 text-red-700";
                text = "None";
              } else if (copiesCount <= 2) {
                cls = "bg-yellow-100 text-yellow-700";
                text = "Low";
              }
              return <span className={`rounded-full px-2 py-1 text-xs font-semibold ${cls}`}>{text}</span>;
            },
          },
        ]}
        rows={books}
        emptyText="No books found"
      />
    </div>
  );
}

export default Books;
