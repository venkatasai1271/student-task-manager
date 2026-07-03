const PRIORITY_LABEL = { low: "Low", medium: "Medium", high: "High" };

function formatDate(iso) {
  if (!iso) return null;
  const d = new Date(iso);
  return d.toLocaleDateString(undefined, { month: "short", day: "numeric" });
}

function isOverdue(iso, completed) {
  if (!iso || completed) return false;
  const due = new Date(iso);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return due < today;
}

export default function TaskCard({ task, onToggle, onEdit, onDelete }) {
  const overdue = isOverdue(task.dueDate, task.completed);

  return (
    <li className={`task-card task-card--${task.priority} ${task.completed ? "task-card--done" : ""}`}>
      <button
        className="task-card__check"
        aria-label={task.completed ? "Mark as pending" : "Mark as complete"}
        onClick={() => onToggle(task)}
      >
        {task.completed ? "✓" : ""}
      </button>

      <div className="task-card__body">
        <p className="task-card__title">{task.title}</p>
        {task.description && <p className="task-card__desc">{task.description}</p>}
        <div className="task-card__meta">
          <span className={`priority-chip priority-chip--${task.priority}`}>
            {PRIORITY_LABEL[task.priority]}
          </span>
          {task.dueDate && (
            <span className={`due-chip ${overdue ? "due-chip--overdue" : ""}`}>
              {overdue ? "Overdue · " : "Due "}
              {formatDate(task.dueDate)}
            </span>
          )}
        </div>
      </div>

      <div className="task-card__actions">
        <button className="icon-btn" aria-label="Edit task" onClick={() => onEdit(task)}>
          Edit
        </button>
        <button className="icon-btn icon-btn--danger" aria-label="Delete task" onClick={() => onDelete(task)}>
          Delete
        </button>
      </div>
    </li>
  );
}
