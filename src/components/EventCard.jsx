import { Link } from "react-router-dom";
import { fmtDate, fmtPrice } from "../utils/helpers";

/**
 * EventCard
 * Props:
 *   event        – single event object
 *   currentUser  – logged-in user (or null)
 *   onRegister   – (eventId: string) => void
 */
export default function EventCard({ event, currentUser, onRegister }) {
  const isRegistered = currentUser && event.attendees.includes(currentUser.id);
  const spotsLeft = event.capacity - event.attendees.length;
  const isFull = spotsLeft <= 0;

  return (
    <div className="card fade-up">
      {/* ── Thumbnail ── */}
      <div
        className="card-img"
        style={{ background: "linear-gradient(135deg,#18181C,#1E1E24)" }}
      >
        <span style={{ fontSize: "3.5rem" }}>{event.emoji}</span>
      </div>

      {/* ── Body ── */}
      <div className="card-body">
        <span className="card-tag">{event.category}</span>
        <div className="card-title">{event.title}</div>

        <div className="card-meta">
          <span className="meta-item">📅 {fmtDate(event.date)}</span>
          <span className="meta-item">⏰ {event.time}</span>
          <span className="meta-item">📍 {event.location}</span>
        </div>

        <p className="card-desc">{event.description}</p>

        {/* ── Attendee bar ── */}
        <div className="attendee-bar">
          <div style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
            <span className="attendee-count">
              {event.attendees.length}/{event.capacity} attendees
            </span>
            {isFull ? (
              <span className="attendee-pill pill-gray">Full</span>
            ) : (
              <span className="attendee-pill pill-green">{spotsLeft} left</span>
            )}
          </div>
          <span style={{ fontSize: "0.85rem", fontWeight: "700", color: "var(--gold)" }}>
            {fmtPrice(event.price)}
          </span>
        </div>

        {/* ── CTA ── */}
        <div style={{ marginTop: "1rem" }}>
          {isRegistered ? (
            <span className="registered-badge">✓ Registered</span>
          ) : currentUser ? (
            <button
              className="btn btn-gold btn-sm"
              disabled={isFull}
              onClick={() => onRegister(event.id)}
              style={{ width: "100%" }}
            >
              {isFull ? "Sold Out" : "Register Now"}
            </button>
          ) : (
            <Link to="/login">
              <button className="btn btn-outline btn-sm" style={{ width: "100%" }}>
                Sign in to Register
              </button>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
