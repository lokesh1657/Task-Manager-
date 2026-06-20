const Task = require("../models/Task");
const History = require("../models/History");

// Helper to log task history
const logHistory = async (taskId, userId, action, taskTitle) => {
  try {
    await History.create({ task: taskId, user: userId, action, taskTitle });
  } catch (error) {
    console.error("Failed to log history:", error.message);
  }
};

// GET /api/tasks
// Supports: ?status=Pending  ?search=login  ?page=1&limit=6  ?sort=oldest
const getAllTasks = async (req, res) => {
  try {
    const { status, search, page = 1, limit = 6, sort } = req.query;

    // Base filter: only this user's tasks, not deleted
    const filter = { user: req.user._id, deletedAt: null };

    if (status) {
      filter.status = status;
    }

    if (search) {
      filter.title = { $regex: search, $options: "i" };
    }

    // Sorting - default newest first
    const sortOption = sort === "oldest" ? { createdAt: 1 } : { createdAt: -1 };

    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);
    const skip = (pageNum - 1) * limitNum;

    const totalTasks = await Task.countDocuments(filter);
    const tasks = await Task.find(filter)
      .sort(sortOption)
      .skip(skip)
      .limit(limitNum);

    res.status(200).json({
      success: true,
      data: tasks,
      pagination: {
        total: totalTasks,
        page: pageNum,
        limit: limitNum,
        totalPages: Math.ceil(totalTasks / limitNum),
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error", error: error.message });
  }
};

// GET /api/tasks/meta/stats - Dashboard statistics
const getTaskStats = async (req, res) => {
  try {
    const baseFilter = { user: req.user._id, deletedAt: null };

    const [total, pending, inProgress, completed] = await Promise.all([
      Task.countDocuments(baseFilter),
      Task.countDocuments({ ...baseFilter, status: "Pending" }),
      Task.countDocuments({ ...baseFilter, status: "In Progress" }),
      Task.countDocuments({ ...baseFilter, status: "Completed" }),
    ]);

    res.status(200).json({
      success: true,
      data: { total, pending, inProgress, completed },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error", error: error.message });
  }
};

// POST /api/tasks
const createTask = async (req, res) => {
  try {
    const { title, description, status } = req.body;

    if (!title || !title.trim()) {
      return res.status(400).json({ success: false, message: "Title is required" });
    }
    if (!description || description.length < 20) {
      return res.status(400).json({ success: false, message: "Description must be at least 20 characters" });
    }

    const task = await Task.create({
      title,
      description,
      status,
      user: req.user._id,
    });

    await logHistory(task._id, req.user._id, "CREATED", task.title);

    res.status(201).json({ success: true, data: task });
  } catch (error) {
    if (error.name === "ValidationError") {
      const messages = Object.values(error.errors).map((e) => e.message);
      return res.status(400).json({ success: false, message: messages.join(", ") });
    }
    res.status(500).json({ success: false, message: "Server error", error: error.message });
  }
};

// PUT /api/tasks/:id - Update task status
const updateTask = async (req, res) => {
  try {
    const { status } = req.body;

    if (!status) {
      return res.status(400).json({ success: false, message: "Status is required" });
    }

    const task = await Task.findOne({ _id: req.params.id, user: req.user._id, deletedAt: null });

    if (!task) {
      return res.status(404).json({ success: false, message: "Task not found" });
    }

    task.status = status;
    await task.save();

    const action = status === "Completed" ? "COMPLETED" : "UPDATED";
    await logHistory(task._id, req.user._id, action, task.title);

    res.status(200).json({ success: true, data: task });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error", error: error.message });
  }
};

// DELETE /api/tasks/:id - Soft delete a task
const deleteTask = async (req, res) => {
  try {
    const task = await Task.findOne({ _id: req.params.id, user: req.user._id, deletedAt: null });

    if (!task) {
      return res.status(404).json({ success: false, message: "Task not found" });
    }

    task.deletedAt = new Date();
    await task.save();

    await logHistory(task._id, req.user._id, "DELETED", task.title);

    res.status(200).json({ success: true, message: "Task deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error", error: error.message });
  }
};

// GET /api/tasks/meta/deleted - View deleted tasks
const getDeletedTasks = async (req, res) => {
  try {
    const tasks = await Task.find({
      user: req.user._id,
      deletedAt: { $ne: null },
    }).sort({ deletedAt: -1 });

    res.status(200).json({ success: true, data: tasks });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error", error: error.message });
  }
};

// PUT /api/tasks/:id/restore - Restore a deleted task
const restoreTask = async (req, res) => {
  try {
    const task = await Task.findOne({
      _id: req.params.id,
      user: req.user._id,
      deletedAt: { $ne: null },
    });

    if (!task) {
      return res.status(404).json({ success: false, message: "Deleted task not found" });
    }

    task.deletedAt = null;
    await task.save();

    await logHistory(task._id, req.user._id, "RESTORED", task.title);

    res.status(200).json({ success: true, data: task });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error", error: error.message });
  }
};

// GET /api/tasks/meta/history - View task history
const getTaskHistory = async (req, res) => {
  try {
    const history = await History.find({ user: req.user._id })
      .sort({ createdAt: -1 })
      .limit(100);

    res.status(200).json({ success: true, data: history });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error", error: error.message });
  }
};

module.exports = {
  getAllTasks,
  getTaskStats,
  createTask,
  updateTask,
  deleteTask,
  getDeletedTasks,
  restoreTask,
  getTaskHistory,
};
