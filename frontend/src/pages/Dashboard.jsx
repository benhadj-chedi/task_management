import { useEffect, useState } from "react";
import TaskCard from "../components/TaskCard";
import TaskForm from "../components/TaskForm";
import React from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { jwtDecode } from "jwt-decode";
export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  useEffect(() => {
    if (!token) navigate("/login");
    axios
      .get("http://localhost:8080/tasks")
      .then((res) => setTasks(res.data))
      .catch((err) => console.log(err));
  }, []);
  const saveTask = (form) => {
    const decodedToken = jwtDecode(localStorage.getItem("token"));
    axios
      .post("http://localhost:8080/tasks/create", {
        title: form.title,
        description: form.description,
        user: decodedToken.id,
      })
      .then(() => {
        axios
          .get("http://localhost:8080/tasks")
          .then((res) => setTasks(res.data))
          .catch((err) => console.log(err));
      })
      .catch((err) => console.log(err));
  };
  const deleteTask = (id) => {
    axios
      .delete("http://localhost:8080/tasks/delete/" + id)
      .then(() => {
        axios
          .get("http://localhost:8080/tasks")
          .then((res) => setTasks(res.data))
          .catch((err) => console.log(err));
      })
      .catch((err) => console.log(err));
  };
  const changeStatus = (id, status) => {
    axios
      .put("http://localhost:8080/tasks/changeStatus/" + id, {
        status: status,
      })
      .then(() => {
        axios
          .get("http://localhost:8080/tasks")
          .then((res) => setTasks(res.data))
          .catch((err) => console.log(err));
      })
      .catch((err) => console.log(err));
  };
  return (
    <div className="dashboard-page">
      <header className="topbar">
        <a className="brand" href="/">
          {" "}
          <span className="brand-mark small">✓</span> TaskFlow
        </a>
        <div className="user-menu">
          <span className="avatar"></span>
          <span className="user-name"></span>
          <button className="button secondary small-button" onClick={logout}>
            Log out
          </button>
        </div>
      </header>

      <main className="dashboard">
        <section className="welcome-row">
          <div>
            <p className="eyebrow">YOUR WORKSPACE</p>
            <h1>
              Good day,
              <span aria-hidden="true">✦</span>
            </h1>
            <p className="muted">Here’s what’s happening with your tasks.</p>
          </div>
        </section>

        <section className="workspace-grid">
          <div className="tasks-panel">
            <div className="section-heading">
              <div>
                <p className="eyebrow">OVERVIEW</p>
                <h2>Your tasks</h2>
              </div>
            </div>
            {tasks.length === 0 ? (
              <p className="muted">Loading tasks...</p>
            ) : tasks.length ? (
              <div className="task-list">
                {tasks.map((task) => (
                  <TaskCard
                    key={task._id}
                    task={task}
                    onDelete={deleteTask}
                    onStatusChange={changeStatus}
                  />
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <div className="empty-icon">☑</div>
                <h3>No tasks here yet</h3>
                <p className="muted">Create a task to get your day moving.</p>
              </div>
            )}
          </div>
          <aside>
            <TaskForm onSave={saveTask} />
          </aside>
        </section>
        <footer className="footer">
          TaskFlow · Your personal task manager
        </footer>
      </main>
    </div>
  );
}
