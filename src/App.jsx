import { useState, useEffect } from "react";
import {
  HashRouter as Router,
  Routes,
  Route,
  Navigate,
  useNavigate,
} from "react-router-dom";

// Styles
import "./styles/global.css";

// Seed data
import { SEED_EVENTS, SEED_USERS } from "./data/seedData";

// Components
import Navbar from "./components/Navbar";

// Pages
import Home          from "./pages/Home";
import Login         from "./pages/Login";
import Register      from "./pages/Register";
import UserDashboard  from "./pages/UserDashboard";
import AdminDashboard from "./pages/AdminDashboard";

/* ─────────────────────────────────────────────────────────
   AppInner — needs to live inside <Router> to call useNavigate
───────────────────────────────────────────────────────── */
function AppInner() {
  // ── Global State (Source of Truth) ──────────────────────

  const [users, setUsers] = useState(() => {
    const stored = localStorage.getItem("evUsers");
    return stored ? JSON.parse(stored) : SEED_USERS;
  });

  const [events, setEvents] = useState(() => {
    const stored = localStorage.getItem("evEvents");
    return stored ? JSON.parse(stored) : SEED_EVENTS;
  });

  const [currentUser, setCurrentUser] = useState(() => {
    const stored = localStorage.getItem("evCurrentUser");
    return stored ? JSON.parse(stored) : null;
  });

  // ── Persist to localStorage ──────────────────────────────

  useEffect(() => {
    localStorage.setItem("evUsers", JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem("evEvents", JSON.stringify(events));
  }, [events]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem("evCurrentUser", JSON.stringify(currentUser));
    } else {
      localStorage.removeItem("evCurrentUser");
    }
  }, [currentUser]);

  // ── Auth Handlers ────────────────────────────────────────

  const handleLogin = (user) => setCurrentUser(user);

  const handleRegisterUser = (newUser) =>
    setUsers((prev) => [...prev, newUser]);

  const navigate = useNavigate();

  const handleLogout = () => {
    setCurrentUser(null);
    navigate("/");
  };

  // ── Event Handlers ───────────────────────────────────────

  /** Register the current user as an attendee of an event */
  const handleEventRegister = (eventId) => {
    if (!currentUser) return;
    setEvents((prev) =>
      prev.map((e) =>
        e.id === eventId && !e.attendees.includes(currentUser.id)
          ? { ...e, attendees: [...e.attendees, currentUser.id] }
          : e
      )
    );
  };

  /** Admin: add a new event */
  const handleAddEvent = (newEvent) =>
    setEvents((prev) => [...prev, newEvent]);

  /** Admin: update an existing event */
  const handleEditEvent = (updatedEvent) =>
    setEvents((prev) =>
      prev.map((e) => (e.id === updatedEvent.id ? updatedEvent : e))
    );

  /** Admin: remove an event */
  const handleDeleteEvent = (eventId) =>
    setEvents((prev) => prev.filter((e) => e.id !== eventId));

  // ── Render ───────────────────────────────────────────────

  return (
    <>
      {/* Navbar receives currentUser and logout handler */}
      <Navbar currentUser={currentUser} onLogout={handleLogout} />

      <Routes>
        {/* ── Public ── */}
        <Route
          path="/"
          element={
            <Home
              events={events}
              currentUser={currentUser}
              onRegister={handleEventRegister}
            />
          }
        />

        <Route
          path="/login"
          element={
            currentUser ? (
              <Navigate to="/dashboard" replace />
            ) : (
              <Login users={users} onLogin={handleLogin} />
            )
          }
        />

        <Route
          path="/register"
          element={
            currentUser ? (
              <Navigate to="/dashboard" replace />
            ) : (
              <Register users={users} onRegister={handleRegisterUser} />
            )
          }
        />

        {/* ── Protected: role-based dashboard ── */}
        <Route
          path="/dashboard"
          element={
            !currentUser ? (
              <Navigate to="/login" replace />
            ) : currentUser.role === "admin" ? (
              <AdminDashboard
                currentUser={currentUser}
                events={events}
                users={users}
                onAddEvent={handleAddEvent}
                onEditEvent={handleEditEvent}
                onDeleteEvent={handleDeleteEvent}
              />
            ) : (
              <UserDashboard
                currentUser={currentUser}
                events={events}
                onRegister={handleEventRegister}
              />
            )
          }
        />

        {/* ── Fallback ── */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

/* ─────────────────────────────────────────────────────────
   App — wraps AppInner in the Router provider
───────────────────────────────────────────────────────── */
export default function App() {
  return (
    <Router>
      <AppInner />
    </Router>
  );
}
