import React from "react";
import { Check, X } from "lucide-react";

export default function TodoItem({
  todo,
  toggleTodo,
  deleteTodo,
  onDragStart,
  onDragOver,
  onDrop,
}) {
  return (
    <li
      className={`todo-item ${todo.completed ? "completed" : ""}`}
      draggable
      onDragStart={(e) => onDragStart(e, todo.id)}
      onDragOver={onDragOver}
      onDrop={(e) => onDrop(e, todo.id)}
    >
      <button
        className={`checkbox ${todo.completed ? "checked" : ""}`}
        onClick={() => toggleTodo(todo.id)}
      >
        {todo.completed && <Check size={14} color="#fff" strokeWidth={3} />}
      </button>

      <span className="todo-text" onClick={() => toggleTodo(todo.id)}>
        {todo.text}
      </span>

      <button className="delete-btn" onClick={() => deleteTodo(todo.id)}>
        <X size={18} />
      </button>
    </li>
  );
}
