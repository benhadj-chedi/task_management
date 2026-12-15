import { useEffect, useState } from "react";
import React from "react";

const emptyForm = { title: "", description: "" };

export default function TaskForm({ onSave }) {
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);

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
      <h2>Create a task</h2>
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

      <div className="form-actions">
        <button className="button primary" disabled={saving}>
          {saving ? "Saving..." : "Add task"}
        </button>
      </div>
    </form>
  );
}
