import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import Dashboard from "./pages/Dashboard";
import Users from "./pages/Users";
import Books from "./pages/Books";
import Issues from "./pages/Issues";

function App() {
  const [activePage, setActivePage] = useState("dashboard");

  const titleMap = {
    dashboard: "Dashboard",
    users: "Users",
    books: "Books",
    issues: "Issues",
  };

  return (
    <div className="min-h-screen bg-slate-100 p-4 md:p-6">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-4 md:flex-row">
        <Sidebar activePage={activePage} setActivePage={setActivePage} />
        <main className="flex-1">
          <Topbar title={titleMap[activePage]} />
          {activePage === "dashboard" && <Dashboard />}
          {activePage === "users" && <Users />}
          {activePage === "books" && <Books />}
          {activePage === "issues" && <Issues />}
        </main>
      </div>
    </div>
  );
}

export default App;
