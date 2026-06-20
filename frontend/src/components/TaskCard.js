import React from "react";
import { CheckCircle, Trash2, RotateCcw, Clock } from "lucide-react";

// Returns a Tailwind color class based on status
function getStatusStyle(status) {
  switch (status) {
    case "Completed":
      return "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300";
    case "In Progress":
      return "bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300";
    case "Pending":
    default:
      return "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300";
  }
}

function TaskCard({ task, onComplete, onDelete, onRestore, isDeletedView }) {
  const formattedDate = new Date(task.createdAt).toLocaleDateString("en-IN", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  return (
    <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-5 shadow-sm hover:shadow-md transition flex flex-col gap-3">
      {/* Title and Status */}
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-semibold text-gray-800 dark:text-white text-base leading-snug">
          {task.title}
        </h3>
        <span
          className={`text-xs font-medium px-2 py-1 rounded-full whitespace-nowrap ${getStatusStyle(
            task.status
          )}`}
        >
          {task.status}
        </span>
      </div>

      {/* Description */}
      <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
        {task.description}
      </p>

      {/* Created Date */}
      <p className="text-xs text-gray-400 dark:text-gray-500 flex items-center gap-1">
        <Clock size={12} /> Created: {formattedDate}
      </p>

      {/* Actions */}
      <div className="flex gap-2 pt-1">
        {isDeletedView ? (
          <button
            onClick={() => onRestore(task._id)}
            className="flex-1 flex items-center justify-center gap-1 text-sm bg-blue-500 hover:bg-blue-600 text-white py-1.5 rounded-lg transition font-medium"
          >
            <RotateCcw size={14} /> Restore
          </button>
        ) : (
          <>
            {task.status !== "Completed" && (
              <button
                onClick={() => onComplete(task._id)}
                className="flex-1 flex items-center justify-center gap-1 text-sm bg-green-500 hover:bg-green-600 text-white py-1.5 rounded-lg transition font-medium"
              >
                <CheckCircle size={14} /> Complete
              </button>
            )}
            <button
              onClick={() => onDelete(task._id)}
              className="flex-1 flex items-center justify-center gap-1 text-sm bg-red-500 hover:bg-red-600 text-white py-1.5 rounded-lg transition font-medium"
            >
              <Trash2 size={14} /> Delete
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default TaskCard;
