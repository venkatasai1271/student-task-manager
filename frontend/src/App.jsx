import { useEffect, useMemo, useState } from "react";
import Header from "./components/Header.jsx";
import AddTaskForm from "./components/AddTaskForm.jsx";
import TaskList from "./components/TaskList.jsx";
import FilterBar from "./components/FilterBar.jsx";
import Modal from "./components/Modal.jsx";
import NotFound from "./components/NotFound.jsx";
import { tasksApi } from "./api.js";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [status, setStatus] = useState("all");
  const [sortBy, setSortBy] = useState("createdAt");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [showAddModal, setShowAddModal] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  async function loadTasks() {
    setLoading(true);
    setError(null);
    try {
      const params = {};
      if (status !== "all") params.status = status;
      if (sortBy) params.sortBy = sortBy;
      const data = await tasksApi.list(params);
      setTasks(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadTasks();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status, sortBy]);

  const pendingCount = useMemo(() => tasks.filter((t) => !t.completed).length, [tasks]);

  async function handleCreate(values) {
    const created = await tasksApi.create(values);
    setTasks((prev) => [created, ...prev]);
    setShowAddModal(false);
  }

  async function handleUpdate(id, values) {
    const updated = await tasksApi.update(id, values);
    setTasks((prev) => prev.map((t) => (t._id === id ? updated : t)));
    setEditingTask(null);
  }

  async function handleToggle(task) {
    const updated = await tasksApi.update(task._id, { completed: !task.completed });
    setTasks((prev) => prev.map((t) => (t._id === task._id ? updated : t)));
  }

  async function handleDelete(task) {
    if (!window.confirm(`Delete "${task.title}"? This can't be undone.`)) return;
    await tasksApi.remove(task._id);
    setTasks((prev) => prev.filter((t) => t._id !== task._id));
  }

  return (
    <div className="page">
      <div className="page__inner">
        <Header onAddClick={() => setShowAddModal(true)} pendingCount={pendingCount} />

        <FilterBar status={status} onStatusChange={setStatus} sortBy={sortBy} onSortChange={setSortBy} />

        <main>
          {loading && <p className="loading-text">Loading tasks…</p>}
          {!loading && error && <NotFound message={error} onRetry={loadTasks} />}
          {!loading && !error && (
            <TaskList tasks={tasks} onToggle={handleToggle} onEdit={setEditingTask} onDelete={handleDelete} />
          )}
        </main>
      </div>

      {showAddModal && (
        <Modal title="New task" onClose={() => setShowAddModal(false)}>
          <AddTaskForm submitLabel="Add task" onSubmit={handleCreate} onCancel={() => setShowAddModal(false)} />
        </Modal>
      )}

      {editingTask && (
        <Modal title="Edit task" onClose={() => setEditingTask(null)}>
          <AddTaskForm
            initialValues={{
              title: editingTask.title,
              description: editingTask.description || "",
              priority: editingTask.priority,
              dueDate: editingTask.dueDate ? editingTask.dueDate.slice(0, 10) : "",
            }}
            submitLabel="Save changes"
            onSubmit={(values) => handleUpdate(editingTask._id, values)}
            onCancel={() => setEditingTask(null)}
          />
        </Modal>
      )}
    </div>
  );
}
