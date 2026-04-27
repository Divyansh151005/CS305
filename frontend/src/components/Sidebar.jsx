function Sidebar({ activePage, setActivePage }) {
  const items = [
    { key: "dashboard", label: "Dashboard" },
    { key: "users", label: "Users" },
    { key: "books", label: "Books" },
    { key: "issues", label: "Issues" },
  ];

  return (
    <aside className="w-full rounded-xl bg-white p-4 shadow-md md:w-60">
      <h2 className="mb-4 text-lg font-semibold text-slate-900">SPB Library</h2>
      <nav className="flex flex-col gap-2">
        {items.map((item) => (
          <button
            key={item.key}
            onClick={() => setActivePage(item.key)}
            className={`rounded-lg px-3 py-2 text-left text-sm font-medium transition ${
              activePage === item.key
                ? "bg-blue-600 text-white"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            {item.label}
          </button>
        ))}
      </nav>
    </aside>
  );
}

export default Sidebar;
