import React from "react";

const TodoItem = ({ todo, toggleTodo, deleteTodo }) => {
  return (
    <li style={{ marginBottom: 8 }}>
      <span
        onClick={() => toggleTodo(todo.id)}
        style={{
          textDecoration: todo.completed ? "line-through" : "none",
          cursor: "pointer",
        }}
      >
        {todo.title}
      </span>
      <button
        onClick={() => deleteTodo(todo.id)}
        style={{ marginLeft: 10, color: "red" }}
      >
        ❌
      </button>
    </li>
  );
};

export default TodoItem;
