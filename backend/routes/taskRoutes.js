const express = require("express");
const router = express.Router();
const {
  getAllTasks,
  getTaskStats,
  createTask,
  updateTask,
  deleteTask,
  getDeletedTasks,
  restoreTask,
  getTaskHistory,
} = require("../controllers/taskController");
const { protect } = require("../middleware/authMiddleware");

// All task routes require a logged-in user
router.use(protect);

// Specific routes BEFORE the /:id route, so "meta/..." is not treated as an id
router.get("/meta/stats", getTaskStats);
router.get("/meta/deleted", getDeletedTasks);
router.get("/meta/history", getTaskHistory);
router.put("/:id/restore", restoreTask);

router.get("/", getAllTasks);
router.post("/", createTask);
router.put("/:id", updateTask);
router.delete("/:id", deleteTask);

module.exports = router;
