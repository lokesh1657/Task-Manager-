import React from "react";

function Loader({ text = "Loading..." }) {
  return (
    <div className="flex justify-center items-center py-20">
      <div className="animate-spin rounded-full h-10 w-10 border-4 border-blue-500 border-t-transparent"></div>
      <span className="ml-3 text-gray-500 dark:text-gray-400">{text}</span>
    </div>
  );
}

export default Loader;
