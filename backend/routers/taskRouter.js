const express = require("express");
const {
  getAllTasks,
  createTask,
  deleteTask,
  changeStatusTask,
} = require("../controllers/taskController");

const taskRouter = express.Router();

taskRouter.get("/", getAllTasks);
taskRouter.post("/create", createTask);
taskRouter.delete("/delete/:id", deleteTask);
taskRouter.put("/changeStatus/:id", changeStatusTask);

module.exports = taskRouter;
