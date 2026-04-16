import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { uid } from "../utils/helpers";

/**
 * Register
 * Props:
 *   users       – full users array from App state (for duplicate-email check)
 *   onRegister  – (newUser: object) => void  — adds user to App state
 */
export default function Register({ users, onRegister }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirm: "",
  });
  const [error, setError]     = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  const set = (key) => (e) =>
    setForm((prev) => ({ ...prev, [key]: e.target.value }));

  const handleSubmit = () => {
    setError("");
    setSuccess("");

    if (!form.name || !form.email || !form.password) {
      setError("All fields are required.");
      return;
    }
    if (form.password !== form.confirm) {
      setError("Passwords do not match.");
      return;
    }
    if (form.password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    if (users.find((u) => u.email === form.email)) {
      setError("Email already registered.");
      return;
    }

    onRegister({
      id:       uid(),
      name:     form.name,
      email:    form.email,
      password: form.password,
      role:     "user",
    });

    setSuccess("Account created! Redirecting…");
    setTimeout(() => navigate("/login"), 1200);
  };

  const fields = [
    { key: "name",     label: "Full Name",        type: "text",     ph: "Jane Smith" },
    { key: "email",    label: "Email Address",     type: "email",    ph: "you@example.com" },
    { key: "password", label: "Password",          type: "password", ph: "Min. 6 characters" },
    { key: "confirm",  label: "Confirm Password",  type: "password", ph: "Repeat password" },
  ];

  return (
    <div className="page-sm fade-in">
      <div className="auth-card">
        {/* Logo */}
        <div className="auth-logo">
          <div className="auth-logo-icon">✦</div>
          <h2 style={{ fontSize: "1.4rem" }}>Create your account</h2>
          <p style={{ color: "var(--muted)", fontSize: "0.85rem", marginTop: "0.3rem" }}>
            Join thousands of event-goers
          </p>
        </div>

        {error   && <div className="alert alert-error">{error}</div>}
        {success && <div className="alert alert-success">{success}</div>}

        {/* Form */}
        <div className="auth-form">
          {fields.map(({ key, label, type, ph }) => (
            <div key={key} className="form-group">
              <label className="label">{label}</label>
              <input
                className="input"
                type={type}
                placeholder={ph}
                value={form[key]}
                onChange={set(key)}
                onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
              />
            </div>
          ))}
          <button
            className="btn btn-gold"
            style={{ width: "100%", marginTop: "0.25rem" }}
            onClick={handleSubmit}
          >
            Create Account
          </button>
        </div>

        <p className="auth-footer">
          Already have an account? <Link to="/login">Sign in</Link>
        </p>
      </div>
    </div>
  );
}
