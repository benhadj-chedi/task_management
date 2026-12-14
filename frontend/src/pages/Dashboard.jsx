import { useState } from "react";
import TaskCard from "../components/TaskCard";
import TaskForm from "../components/TaskForm";
import React, { createContext, useContext, useEffect } from "react";
export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("All");
  const [selectedTask, setSelectedTask] = useState(null);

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
          <button className="button secondary small-button">Log out</button>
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

        <section className="stats-grid">
          <div className="stat-card">
            <span>Total tasks</span>
            <small>All your tasks</small>
          </div>
          <div className="stat-card">
            <span>Pending</span>
            <small>Waiting to start</small>
          </div>
          <div className="stat-card">
            <span>In progress</span>
            <small>Currently working on</small>
          </div>
          <div className="stat-card">
            <span>Completed</span>
            <small>Nicely done</small>
          </div>
        </section>

        <section className="workspace-grid">
          <div className="tasks-panel">
            <div className="section-heading">
              <div>
                <p className="eyebrow">OVERVIEW</p>
                <h2>Your tasks</h2>
              </div>
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                aria-label="Filter tasks"
              >
                <option>All</option>
                <option>Pending</option>
                <option>In Progress</option>
                <option>Completed</option>
              </select>
            </div>
            {tasks.length === 0 ? (
              <p className="muted">Loading tasks...</p>
            ) : tasks.length ? (
              <div className="task-list">
                {tasks.map((task) => (
                  <TaskCard
                    key={task._id}
                    task={task}
                    onEdit={setSelectedTask}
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
            <TaskForm
              selectedTask={selectedTask}
              onCancel={() => setSelectedTask(null)}
            />
          </aside>
        </section>
        <footer className="footer">
          TaskFlow · Your personal task manager
        </footer>
      </main>
    </div>
  );
}
