import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import todoRoutes from "../routes/todoRoutes";

const app = express();
app.use(cors());
app.use(express.json());   

mongoose.connect("mongodb://127.0.0.1:27017/todo_db")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.error(err));

app.use("/api/todos", todoRoutes);

app.use("/", (req, res) => {
  res.send("backend connected")
})

// app.listen(4000, () => console.log("Server running on http://localhost:4000"));
app.listen(4000, () => {
  console.log("🚀 Server running at http://localhost:4000");
}).on("error", (err) => {
  console.error("❌ Failed to start server:", err);
});
