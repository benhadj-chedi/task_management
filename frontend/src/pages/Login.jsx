import { useEffect, useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import React from "react";
import { ToastContainer, toast } from "react-toastify";

export default function Login() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const [form, setForm] = useState({ email: "", password: "" });

  useEffect(() => {
    if (token) navigate("/");
  }, []);
  const submit = async (e) => {
    e.preventDefault();
    axios
      .post("http://localhost:8080/users/login", {
        email: form.email,
        password: form.password,
      })
      .then((res) => {
        localStorage.setItem("token", res.data.token);
        navigate("/");
      })
      .catch((error) => {
        toast.error(error.response.data.message);
      });
  };

  return (
    <main className="auth-page">
      <form className="auth-card" onSubmit={submit}>
        <div className="brand-mark">✓</div>
        <p className="eyebrow">WELCOME BACK</p>
        <h1>Log in to TaskFlow</h1>
        <p className="muted">Manage your work, one task at a time.</p>
        <label>
          Email
          <input
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="you@example.com"
            required
          />
        </label>
        <label>
          Password
          <input
            type="password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            placeholder="Your password"
            required
          />
        </label>
        <button className="button primary full"> Login</button>
        <p className="auth-switch">
          Don't have an account? <Link to="/register">Create one</Link>
        </p>
      </form>
      <ToastContainer />
    </main>
  );
}
