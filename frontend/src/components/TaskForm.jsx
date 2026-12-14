import { useEffect, useState } from "react";
import React from "react";

const emptyForm = { title: "", description: "", status: "Pending" };

export default function TaskForm({ selectedTask, onSave, onCancel }) {
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setForm(
      selectedTask
        ? {
            title: selectedTask.title,
            description: selectedTask.description || "",
            status: selectedTask.status,
          }
        : emptyForm,
    );
  }, [selectedTask]);

  function change(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function submit(event) {
    event.preventDefault();
    setSaving(true);
    try {
      await onSave(form);
      setForm(emptyForm);
    } finally {
      setSaving(false);
    }
  }

  return (
    <form className="task-form" onSubmit={submit}>
      <h2>{selectedTask ? "Edit task" : "Create a task"}</h2>
      <label>
        Title
        <input
          name="title"
          value={form.title}
          onChange={change}
          placeholder="e.g. Learn React Hooks"
          maxLength="120"
          required
        />
      </label>
      <label>
        Description
        <textarea
          name="description"
          value={form.description}
          onChange={change}
          placeholder="Add a few details..."
          rows="3"
        />
      </label>
      <label>
        Status
        <select name="status" value={form.status} onChange={change}>
          <option>Pending</option>
          <option>In Progress</option>
          <option>Completed</option>
        </select>
      </label>
      <div className="form-actions">
        <button className="button primary" disabled={saving}>
          {saving ? "Saving..." : selectedTask ? "Save changes" : "Add task"}
        </button>
        {selectedTask && (
          <button type="button" className="button secondary" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
