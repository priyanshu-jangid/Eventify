import { Link } from "react-router-dom";
import EventCard from "../components/EventCard";

/**
 * UserDashboard
 * Props:
 *   currentUser  – logged-in user object
 *   events       – full events array from App state
 *   onRegister   – (eventId: string) => void
 */
export default function UserDashboard({ currentUser, events, onRegister }) {
  // Filter only events this user has registered for
  const myEvents = events.filter((e) =>
    e.attendees.includes(currentUser.id)
  );

  const upcomingCount = myEvents.filter(
    (e) => new Date(e.date) >= new Date()
  ).length;

  return (
    <div className="page fade-in">
      {/* ── Header ── */}
      <div className="dash-header">
        <div>
          <p className="dash-greeting">Your Dashboard</p>
          <div className="dash-name">{currentUser.name}</div>
          <p style={{ color: "var(--muted)", fontSize: "0.83rem", marginTop: "0.3rem" }}>
            {currentUser.email}
          </p>
        </div>
        <div style={{ textAlign: "right" }}>
          <div style={{ fontSize: "0.75rem", color: "var(--muted)", marginBottom: "0.3rem" }}>
            MEMBER
          </div>
          <span className="nav-badge">✦ Attendee</span>
        </div>
      </div>

      {/* ── Stats ── */}
      <div className="dash-stats">
        <div className="stat-box">
          <div className="stat-val">{myEvents.length}</div>
          <div className="stat-lbl">Events Registered</div>
        </div>
        <div className="stat-box">
          <div className="stat-val">
            {events.filter((e) => !e.attendees.includes(currentUser.id)).length}
          </div>
          <div className="stat-lbl">Available Events</div>
        </div>
        <div className="stat-box">
          <div className="stat-val">{upcomingCount}</div>
          <div className="stat-lbl">Upcoming</div>
        </div>
      </div>

      {/* ── My registrations ── */}
      <div className="section-hdr">
        <h2>My Registrations</h2>
        <div className="section-line" />
      </div>

      {myEvents.length === 0 ? (
        <div className="empty">
          <div className="empty-icon">🎫</div>
          <h3>No registrations yet</h3>
          <p>Browse events and register to see them here.</p>
          <Link to="/">
            <button className="btn btn-gold btn-sm" style={{ marginTop: "1rem" }}>
              Browse Events
            </button>
          </Link>
        </div>
      ) : (
        <div className="grid-3">
          {myEvents.map((event) => (
            <EventCard
              key={event.id}
              event={event}
              currentUser={currentUser}
              onRegister={onRegister}
            />
          ))}
        </div>
      )}
    </div>
  );
}
