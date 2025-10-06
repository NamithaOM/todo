import React from "react";
import type { Todo } from "../services/api";

interface Props {
  todo: Todo;
  onToggle: (id: string, completed: boolean) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, text: string) => void;
}

const TodoItem: React.FC<Props> = ({ todo, onToggle, onDelete, onEdit }) => {
  return (
    <li className="todo-item">
      <span
        style={{ textDecoration: todo.completed ? "line-through" : "none" }}
        onClick={() => onToggle(todo._id, !todo.completed)}
      >
        {todo.text}
      </span>
      <button onClick={() => onEdit(todo._id, prompt("Edit Todo:", todo.text) || todo.text)}>✏️</button>
      <button onClick={() => onDelete(todo._id)}>🗑️</button>
    </li>
  );
};

export default TodoItem;
