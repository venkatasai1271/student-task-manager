// Simple in-memory store so the app runs instantly with zero setup.
// Swap USE_MONGO=true in .env to persist to MongoDB instead (see taskRepository.js).

import { randomUUID } from "crypto";

let tasks = [
  {
    _id: randomUUID(),
    userId: null,
    title: "Welcome to your Task Manager 👋",
    description: "This is a sample task. Edit it, complete it, or delete it to get started.",
    priority: "medium",
    dueDate: null,
    completed: false,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
];

function list({ userId, status } = {}) {
  let result = [...tasks];
  if (userId) result = result.filter((t) => t.userId === userId);
  if (status === "pending") result = result.filter((t) => !t.completed);
  if (status === "completed") result = result.filter((t) => t.completed);
  return result;
}

function findById(id) {
  return tasks.find((t) => t._id === id) || null;
}

function create(data) {
  const now = new Date();
  const task = {
    _id: randomUUID(),
    userId: data.userId || null,
    title: data.title,
    description: data.description || "",
    priority: data.priority || "medium",
    dueDate: data.dueDate || null,
    completed: false,
    createdAt: now,
    updatedAt: now,
  };
  tasks.push(task);
  return task;
}

function update(id, data) {
  const task = findById(id);
  if (!task) return null;
  Object.assign(task, data, { updatedAt: new Date() });
  return task;
}

function remove(id) {
  const before = tasks.length;
  tasks = tasks.filter((t) => t._id !== id);
  return tasks.length < before;
}

export default { list, findById, create, update, remove };
