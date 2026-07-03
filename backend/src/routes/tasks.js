import { Router } from "express";
import {
  listTasks,
  getTask,
  createTask,
  updateTask,
  deleteTask,
} from "../controllers/taskController.js";
// Uncomment to require login on every task route (see optional auth setup in README):
// import { requireAuth } from "../middleware/auth.js";

const router = Router();

// router.use(requireAuth);

router.get("/", listTasks); // GET    /api/tasks?userId=&status=pending|completed&sortBy=priority|dueDate
router.get("/:id", getTask); // GET    /api/tasks/:id
router.post("/", createTask); // POST   /api/tasks
router.put("/:id", updateTask); // PUT    /api/tasks/:id
router.delete("/:id", deleteTask); // DELETE /api/tasks/:id

export default router;
