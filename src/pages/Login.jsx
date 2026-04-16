import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

/**
 * Login
 * Props:
 *   users    – full users array from App state
 *   onLogin  – (user: object) => void  — sets currentUser in App
 */
export default function Login({ users, onLogin }) {
  const [email, setEmail]       = useState("");
  const [password, setPassword] = useState("");
  const [error, setError]       = useState("");
  const navigate = useNavigate();

  const handleSubmit = () => {
    setError("");
    if (!email || !password) {
      setError("Please fill in all fields.");
      return;
    }
    const user = users.find(
      (u) => u.email === email && u.password === password
    );
    if (!user) {
      setError("Invalid credentials. Please try again.");
      return;
    }
    onLogin(user);
    navigate("/dashboard");
  };

  return (
    <div className="page-sm fade-in">
      <div className="auth-card">
        {/* Logo */}
        <div className="auth-logo">
          <div className="auth-logo-icon">✦</div>
          <h2 style={{ fontSize: "1.4rem" }}>Welcome back</h2>
          <p style={{ color: "var(--muted)", fontSize: "0.85rem", marginTop: "0.3rem" }}>
            Sign in to your Eventify account
          </p>
        </div>

        {error && <div className="alert alert-error">{error}</div>}

        {/* Form */}
        <div className="auth-form">
          <div className="form-group">
            <label className="label">Email Address</label>
            <input
              className="input"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
            />
          </div>
          <div className="form-group">
            <label className="label">Password</label>
            <input
              className="input"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
            />
          </div>
          <button
            className="btn btn-gold"
            style={{ width: "100%", marginTop: "0.25rem" }}
            onClick={handleSubmit}
          >
            Sign In
          </button>
        </div>

        {/* Demo credentials hint */}
        <div className="divider">
          <span className="divider-text">Demo credentials</span>
        </div>
        <div
          style={{
            background: "var(--card2)", borderRadius: "8px",
            padding: "0.75rem", fontSize: "0.78rem",
            color: "var(--muted)", lineHeight: 1.7,
          }}
        >
          <strong style={{ color: "var(--gold)" }}>Admin:</strong>{" "}
          admin@event.com / admin123
          <br />
          <strong style={{ color: "var(--text)" }}>User:</strong>{" "}
          Register a new account below
        </div>

        <p className="auth-footer">
          Don't have an account? <Link to="/register">Create one</Link>
        </p>
      </div>
    </div>
  );
}
