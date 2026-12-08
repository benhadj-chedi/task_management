const task = require("../models/task");

const getAllTasks = async (req, res) => {
  const tasks = await task.find({});
  return res.status(200).json(tasks);
};

const createTask = async (req, res) => {
  const { title, description, user } = req.body;

  const newTask = new task({
    title: title,
    description: description,
    user: user,
  });

  await newTask.save();

  return res.status(201).json({ message: "Task created successfully" });
};

const deleteTask = async (req, res) => {
  const { id } = req.params;

  const deletedTask = await task.findByIdAndDelete(id);
  if (!deletedTask) {
    return res.status(404).json({ message: "task not found with this id" });
  }
  return res.status(200).json({ message: "Task deleted successfully" });
};

const changeStatusTask = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  const existantTask = await task.findById(id);
  if (!existantTask) {
    return res.status(404).json({ message: "task not found with this id" });
  }
  if (!["Pending", "InProgress", "Completed"].includes(status)) {
    return res.status(404).json({ message: "status not found" });
  }
  existantTask.status = status;

  await existantTask.save();
  return res.status(200).json({ message: "Task updated successfully" });
};

module.exports = {
  getAllTasks,
  createTask,
  deleteTask,
  changeStatusTask,
};
