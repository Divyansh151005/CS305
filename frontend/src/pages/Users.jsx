import { useEffect, useState } from "react";
import Table from "../components/Table";

const API_BASE = "/api";

function Users() {
  const [name, setName] = useState("");
  const [users, setUsers] = useState([]);
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);
  const [loading, setLoading] = useState(false);

  async function fetchUsers() {
    try {
      const res = await fetch(`${API_BASE}/users`);
      const data = await res.json();
      setUsers(data);
    } catch (error) {
      setMessage("Could not load users");
      setIsError(true);
    }
  }

  async function addUser(e) {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      const res = await fetch(`${API_BASE}/users`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name }),
      });

      const data = await res.json();

      if (!res.ok) {
        setMessage(data.error || "Failed to add user");
        setIsError(true);
        return;
      }

      setName("");
      setMessage("User added");
      setIsError(false);
      await fetchUsers();
    } catch (error) {
      setMessage("Server error");
      setIsError(true);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div className="space-y-4">
      <div className="rounded-xl bg-white p-4 shadow-md">
        <h2 className="mb-3 text-lg font-semibold text-slate-900">Add User</h2>
        <form onSubmit={addUser} className="flex flex-col gap-2 sm:flex-row">
        <input
          type="text"
          placeholder="Enter user name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full rounded-md border border-slate-300 px-3 py-2 outline-none focus:border-blue-500"
        />
        <button
          type="submit"
          disabled={!name.trim() || loading}
          className="rounded-md bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300"
        >
          {loading ? "Adding..." : "Add User"}
        </button>
        </form>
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

      <Table
        columns={[
          { key: "id", label: "ID" },
          { key: "name", label: "Name" },
        ]}
        rows={users}
        emptyText="No users found"
      />
    </div>
  );
}

export default Users;
