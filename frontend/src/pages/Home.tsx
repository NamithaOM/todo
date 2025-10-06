import React, { useEffect, useState } from "react";
import TodoInput from "../components/TodoInput";
import TodoList from "../components/TodoList";
import { getTodos, addTodo, updateTodo, deleteTodo } from "../services/api";
import type { Todo } from "../services/api";

const Home: React.FC = () => {
  const [todos, setTodos] = useState<Todo[]>([]);

  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    const res = await getTodos();
    setTodos(res.data);
  };

  const handleAdd = async (text: string) => {
    const res = await addTodo(text);
    setTodos([...todos, res.data]);
  };

  const handleToggle = async (id: string, completed: boolean) => {
    const res = await updateTodo(id, { completed });
    setTodos(todos.map((t) => (t._id === id ? res.data : t)));
  };

  const handleEdit = async (id: string, text: string) => {
    const res = await updateTodo(id, { text });
    setTodos(todos.map((t) => (t._id === id ? res.data : t)));
  };

  const handleDelete = async (id: string) => {
    await deleteTodo(id);
    setTodos(todos.filter((t) => t._id !== id));
  };

  return (
    <div className="home">
      <h1>Todo App</h1>
      <TodoInput onAdd={handleAdd} />
      <TodoList
        todos={todos}
        onToggle={handleToggle}
        onDelete={handleDelete}
        onEdit={handleEdit}
      />
    </div>
  );
};

export default Home;
