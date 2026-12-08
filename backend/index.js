require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const userRouter = require("./routers/userRouter");
const taskRouter = require("./routers/taskRouter");

connectDB();
const PORT = process.env.SERVER_PORT || 8080;
const server = express();

server.use(express.json());
server.use(cors());
server.use("/users", userRouter);
server.use("/tasks", taskRouter);

server.listen(PORT, () => {
  console.log("server is running in port 8080");
});
