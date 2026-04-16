import { Link } from "react-router-dom";

/**
 * Navbar
 * Props:
 *   currentUser  – the logged-in user object (or null)
 *   onLogout     – handler to log the user out and redirect
 */
export default function Navbar({ currentUser, onLogout }) {
  return (
    <nav className="nav">
      <Link to="/" className="nav-brand">
        EVEN<span>TIFY</span>
      </Link>

      <div className="nav-links">
        <Link to="/" className="nav-link">
          Browse
        </Link>

        {!currentUser ? (
          <>
            <Link to="/login" className="nav-link">
              Sign In
            </Link>
            <Link to="/register">
              <button className="btn btn-gold btn-sm">Join Free</button>
            </Link>
          </>
        ) : (
          <>
            <span className="nav-badge">
              {currentUser.role === "admin"
                ? "⚡ Admin"
                : `👤 ${currentUser.name.split(" ")[0]}`}
            </span>
            <Link to="/dashboard" className="nav-link">
              Dashboard
            </Link>
            <button className="btn-nav" onClick={onLogout}>
              Sign Out
            </button>
          </>
        )}
      </div>
    </nav>
  );
}
