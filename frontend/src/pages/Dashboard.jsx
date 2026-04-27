import { useEffect, useState } from "react";
import Card from "../components/Card";

const API_BASE = "/api";

function Dashboard() {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalBooks: 0,
    issuedBooks: 0,
    availableBooks: 0,
  });

  useEffect(() => {
    async function loadStats() {
      try {
        const [usersRes, booksRes, issuesRes] = await Promise.all([
          fetch(`${API_BASE}/users`),
          fetch(`${API_BASE}/books`),
          fetch(`${API_BASE}/issues`),
        ]);

        if (!usersRes.ok || !booksRes.ok || !issuesRes.ok) {
          throw new Error("Failed to load dashboard stats");
        }

        const users = await usersRes.json();
        const books = await booksRes.json();
        const issues = await issuesRes.json();

        const issuedBooks = issues.filter((i) => !i.return_date).length;
        const availableBooks = books.reduce((sum, b) => sum + Number(b.available_copies || 0), 0);

        setStats({
          totalUsers: users.length,
          totalBooks: books.length,
          issuedBooks,
          availableBooks,
        });
      } catch (err) {
        console.error(err);
      }
    }

    loadStats();
  }, []);

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
      <Card title="Total Users" value={stats.totalUsers} color="blue" />
      <Card title="Total Books" value={stats.totalBooks} color="green" />
      <Card title="Issued Books" value={stats.issuedBooks} color="yellow" />
      <Card title="Available Books" value={stats.availableBooks} color="red" />
    </div>
  );
}

export default Dashboard;
