import { useState } from "react";

const EMPTY = { title: "", description: "", priority: "medium", dueDate: "" };

export default function AddTaskForm({ initialValues, submitLabel = "Add task", onSubmit, onCancel }) {
  const [values, setValues] = useState(initialValues || EMPTY);
  const [error, setError] = useState("");

  function update(field, value) {
    setValues((v) => ({ ...v, [field]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!values.title.trim()) {
      setError("Give the task a title before saving.");
      return;
    }
    setError("");
    onSubmit({
      ...values,
      title: values.title.trim(),
      dueDate: values.dueDate || null,
    });
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <label className="field">
        <span className="field__label">Title</span>
        <input
          className="field__input"
          type="text"
          required
          value={values.title}
          onChange={(e) => update("title", e.target.value)}
          placeholder="Read chapters 4–5"
          autoFocus
        />
      </label>

      <label className="field">
        <span className="field__label">Description</span>
        <textarea
          className="field__input field__input--textarea"
          value={values.description}
          onChange={(e) => update("description", e.target.value)}
          placeholder="Optional notes…"
          rows={3}
        />
      </label>

      <div className="field-row">
        <label className="field">
          <span className="field__label">Priority</span>
          <select
            className="field__input"
            value={values.priority}
            onChange={(e) => update("priority", e.target.value)}
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </label>

        <label className="field">
          <span className="field__label">Due date</span>
          <input
            className="field__input"
            type="date"
            value={values.dueDate || ""}
            onChange={(e) => update("dueDate", e.target.value)}
          />
        </label>
      </div>

      {error && <p className="field-error">{error}</p>}

      <div className="task-form__actions">
        {onCancel && (
          <button type="button" className="btn btn--ghost" onClick={onCancel}>
            Cancel
          </button>
        )}
        <button type="submit" className="btn btn--primary">
          {submitLabel}
        </button>
      </div>
    </form>
  );
}
