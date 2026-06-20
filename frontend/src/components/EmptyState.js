import React from "react";

function EmptyState({ icon = "📭", title = "No data found", message = "" }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <span className="text-6xl mb-4">{icon}</span>
      <h3 className="text-xl font-semibold text-gray-700 dark:text-gray-300">
        {title}
      </h3>
      {message && (
        <p className="text-gray-400 dark:text-gray-500 mt-2 text-sm">{message}</p>
      )}
    </div>
  );
}

export default EmptyState;
