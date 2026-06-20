import React from "react";

function StatsCards({ stats }) {
  const cards = [
    { label: "Total Tasks", value: stats.total, color: "bg-blue-500" },
    { label: "Pending", value: stats.pending, color: "bg-red-500" },
    { label: "In Progress", value: stats.inProgress, color: "bg-yellow-500" },
    { label: "Completed", value: stats.completed, color: "bg-green-500" },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
      {cards.map((card) => (
        <div
          key={card.label}
          className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-4 flex items-center gap-3"
        >
          <div className={`w-2 h-10 rounded-full ${card.color}`}></div>
          <div>
            <p className="text-xl font-bold text-gray-800 dark:text-white">
              {card.value ?? 0}
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400">{card.label}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default StatsCards;
