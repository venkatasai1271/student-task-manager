const STATUS_OPTIONS = [
  { value: "all", label: "All" },
  { value: "pending", label: "Pending" },
  { value: "completed", label: "Completed" },
];

export default function FilterBar({ status, onStatusChange, sortBy, onSortChange }) {
  return (
    <div className="filter-bar">
      <div className="filter-bar__tabs" role="tablist" aria-label="Filter tasks by status">
        {STATUS_OPTIONS.map((opt) => (
          <button
            key={opt.value}
            role="tab"
            aria-selected={status === opt.value}
            className={`filter-tab ${status === opt.value ? "filter-tab--active" : ""}`}
            onClick={() => onStatusChange(opt.value)}
          >
            {opt.label}
          </button>
        ))}
      </div>

      <label className="filter-bar__sort">
        <span>Sort by</span>
        <select value={sortBy} onChange={(e) => onSortChange(e.target.value)}>
          <option value="createdAt">Newest</option>
          <option value="priority">Priority</option>
          <option value="dueDate">Due date</option>
        </select>
      </label>
    </div>
  );
}
