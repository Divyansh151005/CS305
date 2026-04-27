function Card({ title, value, color = "blue" }) {
  const colorMap = {
    blue: "bg-blue-50 text-blue-700",
    green: "bg-green-50 text-green-700",
    yellow: "bg-yellow-50 text-yellow-700",
    red: "bg-red-50 text-red-700",
  };

  return (
    <div className="rounded-xl bg-white p-4 shadow-md">
      <p className="text-sm text-slate-500">{title}</p>
      <p className={`mt-2 inline-block rounded-md px-2 py-1 text-2xl font-bold ${colorMap[color] || colorMap.blue}`}>
        {value}
      </p>
    </div>
  );
}

export default Card;
