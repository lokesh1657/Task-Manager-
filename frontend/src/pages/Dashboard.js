import React, { useEffect, useState, useCallback } from "react";
import toast from "react-hot-toast";
import TaskCard from "../components/TaskCard";
import StatsCards from "../components/StatsCards";
import SearchBar from "../components/SearchBar";
import Pagination from "../components/Pagination";
import Loader from "../components/Loader";
import EmptyState from "../components/EmptyState";
import { fetchTasks, fetchTaskStats, updateTask, deleteTask } from "../services/taskService";

const FILTERS = ["All", "Pending", "In Progress", "Completed"];

function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState({ total: 0, pending: 0, inProgress: 0, completed: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [activeFilter, setActiveFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("newest");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const limit = 6;

  const loadTasks = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const params = { page, limit, sort };
      if (activeFilter !== "All") params.status = activeFilter;
      if (search.trim()) params.search = search.trim();

      const res = await fetchTasks(params);
      setTasks(res.data.data);
      setTotalPages(res.data.pagination.totalPages || 1);
    } catch (err) {
      setError("Failed to load tasks. Make sure the backend is running.");
    } finally {
      setLoading(false);
    }
  }, [activeFilter, search, sort, page]);

  const loadStats = async () => {
    try {
      const res = await fetchTaskStats();
      setStats(res.data.data);
    } catch (err) {
      // stats failure shouldn't block the dashboard
    }
  };

  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  useEffect(() => {
    loadStats();
  }, [tasks]);

  // Reset to page 1 whenever filter/search/sort changes
  useEffect(() => {
    setPage(1);
  }, [activeFilter, search, sort]);

  const handleComplete = async (id) => {
    try {
      await updateTask(id, "Completed");
      setTasks((prev) =>
        prev.map((t) => (t._id === id ? { ...t, status: "Completed" } : t))
      );
      loadStats();
      toast.success("Task marked as completed!");
    } catch (err) {
      toast.error("Failed to update task.");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this task?")) return;
    try {
      await deleteTask(id);
      setTasks((prev) => prev.filter((t) => t._id !== id));
      loadStats();
      toast.success("Task deleted. You can restore it from Deleted Tasks.");
    } catch (err) {
      toast.error("Failed to delete task.");
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      {/* Page Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-800 dark:text-white">
          Dashboard
        </h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">
          Manage and track all your tasks in one place.
        </p>
      </div>

      {/* Dashboard Statistics */}
      <StatsCards stats={stats} />

      {/* Search + Sort */}
      <SearchBar value={search} onChange={setSearch} sort={sort} onSortChange={setSort} />

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2 mb-6">
        {FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => setActiveFilter(f)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition border ${
              activeFilter === f
                ? "bg-blue-600 text-white border-blue-600"
                : "border-gray-300 dark:border-gray-600 text-gray-600 dark:text-gray-300 hover:border-blue-400 hover:text-blue-600 dark:hover:text-blue-400"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Loading */}
      {loading && <Loader text="Loading tasks..." />}

      {/* Error */}
      {error && !loading && (
        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-400 rounded-lg p-4 text-sm">
          {error}
        </div>
      )}

      {/* Empty State */}
      {!loading && !error && tasks.length === 0 && (
        <EmptyState
          title="No tasks found"
          message={
            activeFilter === "All" && !search
              ? "Create your first task by clicking '+ Add Task'."
              : "Try adjusting your search or filter."
          }
        />
      )}

      {/* Task Grid */}
      {!loading && !error && tasks.length > 0 && (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {tasks.map((task) => (
              <TaskCard
                key={task._id}
                task={task}
                onComplete={handleComplete}
                onDelete={handleDelete}
              />
            ))}
          </div>

          <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />
        </>
      )}
    </div>
  );
}

export default Dashboard;
