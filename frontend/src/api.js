import axios from "axios";

const BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

const client = axios.create({ baseURL: BASE_URL });

export const tasksApi = {
  list: (params) => client.get("/tasks", { params }).then((r) => r.data),
  get: (id) => client.get(`/tasks/${id}`).then((r) => r.data),
  create: (data) => client.post("/tasks", data).then((r) => r.data),
  update: (id, data) => client.put(`/tasks/${id}`, data).then((r) => r.data),
  remove: (id) => client.delete(`/tasks/${id}`),
};

export default client;
