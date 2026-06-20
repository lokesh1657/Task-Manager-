import React, { useEffect, useState } from "react";
import Loader from "../components/Loader";
import EmptyState from "../components/EmptyState";
import { fetchTaskHistory } from "../services/taskService";

const ACTION_STYLES = {
  CREATED: "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300",
  UPDATED: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300",
  COMPLETED: "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300",
  DELETED: "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300",
  RESTORED: "bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300",
};

function History() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadHistory = async () => {
      setLoading(true);
      setError("");
      try {
        const res = await fetchTaskHistory();
        setHistory(res.data.data);
      } catch (err) {
        setError("Failed to load task history.");
      } finally {
        setLoading(false);
      }
    };
    loadHistory();
  }, []);

  const formatDate = (dateStr) =>
    new Date(dateStr).toLocaleString("en-IN", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-800 dark:text-white">
          Task History
        </h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">
          A timeline of all actions performed on your tasks.
        </p>
      </div>

      {loading && <Loader text="Loading history..." />}

      {error && !loading && (
        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-400 rounded-lg p-4 text-sm">
          {error}
        </div>
      )}

      {!loading && !error && history.length === 0 && (
        <EmptyState icon="🕓" title="No history yet" message="Activity on your tasks will appear here." />
      )}

      {!loading && !error && history.length > 0 && (
        <div className="flex flex-col gap-3">
          {history.map((item) => (
            <div
              key={item._id}
              className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-4 flex items-center justify-between gap-3"
            >
              <div>
                <p className="text-sm font-medium text-gray-800 dark:text-white">
                  {item.taskTitle || "Untitled Task"}
                </p>
                <p className="text-xs text-gray-400 dark:text-gray-500 mt-0.5">
                  {formatDate(item.createdAt)}
                </p>
              </div>
              <span
                className={`text-xs font-medium px-2.5 py-1 rounded-full whitespace-nowrap ${
                  ACTION_STYLES[item.action] || "bg-gray-100 text-gray-700"
                }`}
              >
                {item.action}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default History;
