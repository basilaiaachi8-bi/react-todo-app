import React from "react";

export default function TodoFilter({
  activeCount,
  filter,
  setFilter,
  clearCompleted,
  isMobile,
}) {
  const filterButtons = (
    <div className="filter-options">
      {["all", "active", "completed"].map((f) => (
        <button
          key={f}
          className={filter === f ? "active" : ""}
          onClick={() => setFilter(f)}
        >
          {f.charAt(0).toUpperCase() + f.slice(1)}
        </button>
      ))}
    </div>
  );

  if (isMobile) {
    return filterButtons;
  }

  return (
    <div className="todo-footer">
      <span>{activeCount} items left</span>
      {filterButtons}
      <button onClick={clearCompleted} className="clear-btn">
        Clear Completed
      </button>
    </div>
  );
}
