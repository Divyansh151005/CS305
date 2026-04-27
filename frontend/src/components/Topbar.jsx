function Topbar({ title }) {
  return (
    <div className="mb-4 flex items-center justify-between rounded-xl bg-white p-4 shadow-md">
      <h1 className="text-xl font-semibold text-slate-900 md:text-2xl">{title}</h1>
      <div className="rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-700">
        Admin
      </div>
    </div>
  );
}

export default Topbar;
