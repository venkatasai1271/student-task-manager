import taskRepository from "../repositories/taskRepository.js";

const PRIORITIES = ["low", "medium", "high"];

export async function listTasks(req, res) {
  try {
    const { userId, status, sortBy } = req.query;
    const tasks = await taskRepository.list({ userId, status, sortBy });
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch tasks", details: err.message });
  }
}

export async function getTask(req, res) {
  try {
    const task = await taskRepository.findById(req.params.id);
    if (!task) return res.status(404).json({ error: "Task not found" });
    res.json(task);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch task", details: err.message });
  }
}

export async function createTask(req, res) {
  try {
    const { title, description, priority, dueDate, userId } = req.body;

    if (!title || !title.trim()) {
      return res.status(400).json({ error: "Title is required" });
    }
    if (priority && !PRIORITIES.includes(priority)) {
      return res.status(400).json({ error: "Priority must be low, medium, or high" });
    }

    const task = await taskRepository.create({
      title: title.trim(),
      description: description?.trim() || "",
      priority: priority || "medium",
      dueDate: dueDate || null,
      userId: userId || null,
    });

    res.status(201).json(task);
  } catch (err) {
    res.status(500).json({ error: "Failed to create task", details: err.message });
  }
}

export async function updateTask(req, res) {
  try {
    const existing = await taskRepository.findById(req.params.id);
    if (!existing) return res.status(404).json({ error: "Task not found" });

    const { title, description, priority, dueDate, completed } = req.body;

    if (priority && !PRIORITIES.includes(priority)) {
      return res.status(400).json({ error: "Priority must be low, medium, or high" });
    }

    const updates = {};
    if (title !== undefined) updates.title = title.trim();
    if (description !== undefined) updates.description = description.trim();
    if (priority !== undefined) updates.priority = priority;
    if (dueDate !== undefined) updates.dueDate = dueDate;
    if (completed !== undefined) updates.completed = completed;

    const task = await taskRepository.update(req.params.id, updates);
    res.json(task);
  } catch (err) {
    res.status(500).json({ error: "Failed to update task", details: err.message });
  }
}

export async function deleteTask(req, res) {
  try {
    const deleted = await taskRepository.remove(req.params.id);
    if (!deleted) return res.status(404).json({ error: "Task not found" });
    res.status(204).send();
  } catch (err) {
    res.status(500).json({ error: "Failed to delete task", details: err.message });
  }
}
