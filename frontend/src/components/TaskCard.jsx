export default function TaskCard({ task, onEdit, onDelete, onStatusChange }) {
  return (
    <article className="task-card">
      <div className="task-card-top">
        <div>
          <span
            className={`status status-${task.status.toLowerCase().replace(" ", "-")}`}
          >
            {task.status}
          </span>
          <h3>{task.title}</h3>
        </div>
        <div className="task-actions">
          <button
            className="icon-button"
            onClick={() => onEdit(task)}
            aria-label="Edit task"
          >
            Edit
          </button>
          <button
            className="icon-button danger-text"
            onClick={() => onDelete(task._id)}
            aria-label="Delete task"
          >
            Delete
          </button>
        </div>
      </div>
      {task.description && <p>{task.description}</p>}
      <div className="task-card-bottom">
        <small>Created {new Date(task.createdAt).toLocaleDateString()}</small>
        <select
          aria-label={`Change status for ${task.title}`}
          value={task.status}
          onChange={(event) => onStatusChange(task, event.target.value)}
        >
          <option>Pending</option>
          <option>In Progress</option>
          <option>Completed</option>
        </select>
      </div>
    </article>
  );
}
