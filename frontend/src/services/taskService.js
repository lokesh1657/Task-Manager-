import api from "./api";

// Get all tasks - supports query params: status, search, page, limit, sort
export const fetchTasks = (params = {}) => api.get("/tasks", { params });

// Get dashboard statistics
export const fetchTaskStats = () => api.get("/tasks/meta/stats");

// Create a new task
export const createTask = (taskData) => api.post("/tasks", taskData);

// Update task status
export const updateTask = (id, status) => api.put(`/tasks/${id}`, { status });

// Delete a task (soft delete)
export const deleteTask = (id) => api.delete(`/tasks/${id}`);

// Get deleted tasks
export const fetchDeletedTasks = () => api.get("/tasks/meta/deleted");

// Restore a deleted task
export const restoreTask = (id) => api.put(`/tasks/${id}/restore`);

// Get task history
export const fetchTaskHistory = () => api.get("/tasks/meta/history");
