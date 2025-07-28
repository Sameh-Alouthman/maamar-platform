export default function FilterPanel({ filters, setFilters }) {
  const handleChange = (key, val) => {
    setFilters((prev) => ({ ...prev, [key]: val }));
  };

  return (
    <div
      className="bg-white p-4 mb-4 rounded shadow flex flex-wrap gap-4"
      dir="rtl"
    >
      <input
        type="text"
        placeholder="معرف المزود"
        value={filters.acceptedBy || ""}
        onChange={(e) => handleChange("acceptedBy", e.target.value)}
        className="border rounded px-3 py-2 w-48"
      />
      <select
        value={filters.status || ""}
        onChange={(e) => handleChange("status", e.target.value)}
        className="border rounded px-3 py-2 w-48"
      >
        <option value="">كل الحالات</option>
        <option value="pending">بانتظار القبول</option>
        <option value="accepted">مقبولة</option>
        <option value="completed">منتهية</option>
      </select>
      <input
        type="date"
        value={filters.fromDate || ""}
        onChange={(e) => handleChange("fromDate", e.target.value)}
        className="border rounded px-3 py-2"
      />
      <input
        type="date"
        value={filters.toDate || ""}
        onChange={(e) => handleChange("toDate", e.target.value)}
        className="border rounded px-3 py-2"
      />
    </div>
  );
}
