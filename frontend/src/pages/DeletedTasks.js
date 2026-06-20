import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import TaskCard from "../components/TaskCard";
import Loader from "../components/Loader";
import EmptyState from "../components/EmptyState";
import { fetchDeletedTasks, restoreTask } from "../services/taskService";

function DeletedTasks() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadDeletedTasks = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetchDeletedTasks();
      setTasks(res.data.data);
    } catch (err) {
      setError("Failed to load deleted tasks.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDeletedTasks();
  }, []);

  const handleRestore = async (id) => {
    try {
      await restoreTask(id);
      setTasks((prev) => prev.filter((t) => t._id !== id));
      toast.success("Task restored successfully!");
    } catch (err) {
      toast.error("Failed to restore task.");
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-800 dark:text-white">
          Deleted Tasks
        </h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">
          Restore tasks that were deleted by mistake.
        </p>
      </div>

      {loading && <Loader text="Loading deleted tasks..." />}

      {error && !loading && (
        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-400 rounded-lg p-4 text-sm">
          {error}
        </div>
      )}

      {!loading && !error && tasks.length === 0 && (
        <EmptyState
          icon="🗑️"
          title="No deleted tasks"
          message="Tasks you delete will show up here for restoring."
        />
      )}

      {!loading && !error && tasks.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {tasks.map((task) => (
            <TaskCard key={task._id} task={task} onRestore={handleRestore} isDeletedView />
          ))}
        </div>
      )}
    </div>
  );
}

export default DeletedTasks;
