import Task from "../models/Task.js";

export async function getTasks(req, res) {
  try {
    const { status } = req.query;
    const q = { user: req.user.id };
    if (status) q.status = status;
    const tasks = await Task.find(q).sort({ createdAt: -1 });
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
}

export async function createTask(req, res) {
  try {
    const { title, description, status, priority, dueDate } = req.body;
    if (!title) return res.status(400).json({ message: "Title is required" });
    const task = await Task.create({ user: req.user.id, title, description, status, priority, dueDate });
    res.status(201).json(task);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
}

export async function updateTask(req, res) {
  try {
    const { id } = req.params;
    const update = req.body;
    const task = await Task.findOneAndUpdate({ _id: id, user: req.user.id }, update, { new: true });
    if (!task) return res.status(404).json({ message: "Task not found" });
    res.json(task);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
}

export async function deleteTask(req, res) {
  try {
    const { id } = req.params;
    const task = await Task.findOneAndDelete({ _id: id, user: req.user.id });
    if (!task) return res.status(404).json({ message: "Task not found" });
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
}
