import { Request, Response } from "express";
import Todo from "../models/Todo";

export const getTodos = async (req: Request, res: Response) => {
    const todos = await Todo.find();
    res.json(todos);
};

export const addTodo = async (req: Request, res: Response) => {
    const { text } = req.body;

    const todo = new Todo({ text });
    await todo.save();
    res.json(todo);
};

export const updateTodo = async (req: Request, res: Response) => {
    const { id } = req.params;
    const { text, completed } = req.body;
    const todo = await Todo.findByIdAndUpdate(id, { text, completed }, { new: true });
    res.json(todo);
};

export const deleteTodo = async (req: Request, res: Response) => {
    const { id } = req.params;
    await Todo.findByIdAndDelete(id);
    res.json({ message: "Todo deleted" });
};
