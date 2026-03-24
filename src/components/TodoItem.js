import React from "react";

function TodoItem({ todo, deleteTodo, toggleComplete }) {
  return (
    <div className={`todo ${todo.completed ? "completed" : "pending"}`}>
      
      <span
        style={{
          textDecoration: todo.completed ? "line-through" : "none",
          fontWeight: "bold",
        }}
      >
        {todo.text}
      </span>

      <div>
        
        <button onClick={() => toggleComplete(todo.id)}>
          {todo.completed ? "Mark Pending" : "Mark Completed"}
        </button>

        
        <button onClick={() => deleteTodo(todo.id)}>Delete</button>
      </div>
    </div>
  );
}

export default TodoItem;