import axios from "axios";

const API_URL = "http://localhost:4000/api/todos";

export interface Todo {
  _id: string;
  text: string;
  completed: boolean;
}

export const addTodo = (text: string) => axios.post<Todo>(API_URL, { text });
export const getTodos = () => axios.get<Todo[]>(API_URL);
export const updateTodo = (id: string, data: Partial<Todo>) => axios.put<Todo>(`${API_URL}/${id}`, data);
export const deleteTodo = (id: string) => axios.delete(`${API_URL}/${id}`);
