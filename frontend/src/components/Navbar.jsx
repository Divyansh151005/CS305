function Navbar({ activePage, setActivePage }) {
  const baseBtn =
    "rounded-md px-4 py-2 text-sm font-medium transition-colors";

  return (
    <div className="mb-5 flex flex-wrap gap-2 rounded-lg border border-slate-200 bg-white p-2 shadow-sm">
      <button
        className={`${baseBtn} ${
          activePage === "users"
            ? "bg-blue-600 text-white"
            : "bg-slate-100 text-slate-700 hover:bg-slate-200"
        }`}
        onClick={() => setActivePage("users")}
      >
        Users
      </button>
      <button
        className={`${baseBtn} ${
          activePage === "books"
            ? "bg-blue-600 text-white"
            : "bg-slate-100 text-slate-700 hover:bg-slate-200"
        }`}
        onClick={() => setActivePage("books")}
      >
        Books
      </button>
      <button
        className={`${baseBtn} ${
          activePage === "issues"
            ? "bg-blue-600 text-white"
            : "bg-slate-100 text-slate-700 hover:bg-slate-200"
        }`}
        onClick={() => setActivePage("issues")}
      >
        Issue / Return
      </button>
    </div>
  );
}

export default Navbar;
