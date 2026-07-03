import Task from "../models/Task.js";
import memoryStore from "../store/memoryStore.js";

const USE_MONGO = process.env.USE_MONGO === "true";

// One repository interface, two implementations. Controllers never need to
// know which storage backend is active.
const taskRepository = {
  async list({ userId, status, sortBy } = {}) {
    if (!USE_MONGO) {
      let results = memoryStore.list({ userId, status });
      if (sortBy === "priority") {
        const order = { high: 0, medium: 1, low: 2 };
        results = [...results].sort((a, b) => order[a.priority] - order[b.priority]);
      } else if (sortBy === "dueDate") {
        results = [...results].sort((a, b) => {
          if (!a.dueDate) return 1;
          if (!b.dueDate) return -1;
          return new Date(a.dueDate) - new Date(b.dueDate);
        });
      } else {
        results = [...results].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      }
      return results;
    }

    const query = {};
    if (userId) query.userId = userId;
    if (status === "pending") query.completed = false;
    if (status === "completed") query.completed = true;

    let sort = { createdAt: -1 };
    if (sortBy === "priority") sort = { priority: 1 };
    if (sortBy === "dueDate") sort = { dueDate: 1 };

    return Task.find(query).sort(sort);
  },

  async findById(id) {
    if (!USE_MONGO) return memoryStore.findById(id);
    return Task.findById(id);
  },

  async create(data) {
    if (!USE_MONGO) return memoryStore.create(data);
    return Task.create(data);
  },

  async update(id, data) {
    if (!USE_MONGO) return memoryStore.update(id, data);
    return Task.findByIdAndUpdate(id, data, { new: true, runValidators: true });
  },

  async remove(id) {
    if (!USE_MONGO) return memoryStore.remove(id);
    const result = await Task.findByIdAndDelete(id);
    return Boolean(result);
  },
};

export default taskRepository;
