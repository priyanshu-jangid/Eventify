import { useState } from "react";
import { uid } from "../utils/helpers";
import { fmtDate } from "../utils/helpers";

const BLANK_FORM = {
  title:       "",
  category:    "Technology",
  date:        "",
  time:        "09:00",
  location:    "",
  description: "",
  capacity:    100,
  price:       0,
  emoji:       "🎉",
};

/**
 * AdminDashboard
 * Props:
 *   currentUser   – logged-in admin user
 *   events        – full events array from App state
 *   users         – full users array from App state
 *   onAddEvent    – (event: object) => void
 *   onEditEvent   – (updatedEvent: object) => void
 *   onDeleteEvent – (eventId: string) => void
 */
export default function AdminDashboard({
  currentUser,
  events,
  users,
  onAddEvent,
  onEditEvent,
  onDeleteEvent,
}) {
  const [form, setForm]         = useState(BLANK_FORM);
  const [editingId, setEditingId] = useState(null);
  const [msg, setMsg]           = useState("");
  const [search, setSearch]     = useState("");

  const set = (key) => (e) =>
    setForm((prev) => ({ ...prev, [key]: e.target.value }));

  const showMsg = (type, text) => {
    setMsg(`${type}:${text}`);
    setTimeout(() => setMsg(""), 3000);
  };

  const handleSave = () => {
    if (!form.title || !form.date || !form.location) {
      showMsg("error", "Title, date, and location are required.");
      return;
    }

    if (editingId) {
      onEditEvent({
        ...form,
        id:        editingId,
        capacity:  Number(form.capacity),
        price:     Number(form.price),
        attendees: events.find((e) => e.id === editingId)?.attendees || [],
      });
      showMsg("success", "Event updated successfully.");
    } else {
      onAddEvent({
        ...form,
        id:        uid(),
        capacity:  Number(form.capacity),
        price:     Number(form.price),
        attendees: [],
      });
      showMsg("success", "Event created successfully.");
    }

    setForm(BLANK_FORM);
    setEditingId(null);
  };

  const startEdit = (ev) => {
    setForm({
      title:       ev.title,
      category:    ev.category,
      date:        ev.date,
      time:        ev.time,
      location:    ev.location,
      description: ev.description,
      capacity:    ev.capacity,
      price:       ev.price,
      emoji:       ev.emoji,
    });
    setEditingId(ev.id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const cancelEdit = () => {
    setForm(BLANK_FORM);
    setEditingId(null);
  };

  const filteredEvents = events.filter((e) =>
    e.title.toLowerCase().includes(search.toLowerCase())
  );

  const totalAttendees = events.reduce((s, e) => s + e.attendees.length, 0);
  const msgType = msg.startsWith("error:") ? "error" : "success";
  const msgText = msg.replace(/^(error|success):/, "");

  return (
    <div className="page fade-in">
      {/* ── Header ── */}
      <div className="dash-header">
        <div>
          <p className="dash-greeting">Admin Panel</p>
          <div className="dash-name">Control Center</div>
          <p style={{ color: "var(--muted)", fontSize: "0.83rem", marginTop: "0.3rem" }}>
            Signed in as {currentUser.email}
          </p>
        </div>
        <span className="nav-badge">⚡ Administrator</span>
      </div>

      {/* ── Stats ── */}
      <div className="dash-stats">
        <div className="stat-box">
          <div className="stat-val">{events.length}</div>
          <div className="stat-lbl">Total Events</div>
        </div>
        <div className="stat-box">
          <div className="stat-val">{users.filter((u) => u.role !== "admin").length}</div>
          <div className="stat-lbl">Registered Users</div>
        </div>
        <div className="stat-box">
          <div className="stat-val">{totalAttendees}</div>
          <div className="stat-lbl">Total Registrations</div>
        </div>
        <div className="stat-box">
          <div className="stat-val">
            {events.filter((e) => e.attendees.length >= e.capacity).length}
          </div>
          <div className="stat-lbl">Sold Out</div>
        </div>
      </div>

      {/* ── Add / Edit Form ── */}
      <div className="admin-form">
        <div className="section-hdr" style={{ marginBottom: "1.25rem" }}>
          <h2 style={{ fontSize: "1.2rem" }}>
            {editingId ? "✏️ Edit Event" : "➕ New Event"}
          </h2>
          {editingId && (
            <button className="btn btn-outline btn-sm" onClick={cancelEdit}>
              Cancel
            </button>
          )}
        </div>

        {msg && (
          <div className={`alert alert-${msgType}`} style={{ marginBottom: "1rem" }}>
            {msgText}
          </div>
        )}

        <div className="form-grid">
          {/* Title */}
          <div className="form-group">
            <label className="label">Event Title</label>
            <input
              className="input"
              placeholder="e.g. Tech Summit 2025"
              value={form.title}
              onChange={set("title")}
            />
          </div>

          {/* Category */}
          <div className="form-group">
            <label className="label">Category</label>
            <select className="input" value={form.category} onChange={set("category")}>
              {["Technology", "Music", "Business", "Health", "Arts"].map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>

          {/* Date */}
          <div className="form-group">
            <label className="label">Date</label>
            <input className="input" type="date" value={form.date} onChange={set("date")} />
          </div>

          {/* Time */}
          <div className="form-group">
            <label className="label">Time</label>
            <input className="input" type="time" value={form.time} onChange={set("time")} />
          </div>

          {/* Location */}
          <div className="form-group">
            <label className="label">Location</label>
            <input
              className="input"
              placeholder="City, State"
              value={form.location}
              onChange={set("location")}
            />
          </div>

          {/* Emoji */}
          <div className="form-group">
            <label className="label">Emoji Icon</label>
            <input
              className="input"
              placeholder="e.g. 🎉"
              value={form.emoji}
              onChange={set("emoji")}
            />
          </div>

          {/* Capacity */}
          <div className="form-group">
            <label className="label">Capacity</label>
            <input
              className="input"
              type="number"
              min="1"
              value={form.capacity}
              onChange={set("capacity")}
            />
          </div>

          {/* Price */}
          <div className="form-group">
            <label className="label">Price ($)</label>
            <input
              className="input"
              type="number"
              min="0"
              value={form.price}
              onChange={set("price")}
            />
          </div>
        </div>

        {/* Description */}
        <div className="form-group" style={{ marginTop: "1rem" }}>
          <label className="label">Description</label>
          <textarea
            className="input"
            placeholder="Describe the event…"
            value={form.description}
            onChange={set("description")}
          />
        </div>

        <button className="btn btn-gold" style={{ marginTop: "1.25rem" }} onClick={handleSave}>
          {editingId ? "Save Changes" : "Create Event"}
        </button>
      </div>

      {/* ── Events list ── */}
      <div className="section-hdr">
        <h2>Manage Events</h2>
        <div className="section-line" />
      </div>

      <div className="search-bar" style={{ marginBottom: "1rem" }}>
        <span className="search-icon">🔍</span>
        <input
          className="search-input"
          placeholder="Filter events…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "0.65rem" }}>
        {filteredEvents.length === 0 ? (
          <div className="empty">
            <div className="empty-icon">📋</div>
            <h3>No events found</h3>
          </div>
        ) : (
          filteredEvents.map((ev) => (
            <div key={ev.id} className="admin-event-row">
              <div style={{ fontSize: "1.5rem", flexShrink: 0 }}>{ev.emoji}</div>

              <div className="admin-event-info">
                <div className="admin-event-title">{ev.title}</div>
                <div className="admin-event-meta">
                  {fmtDate(ev.date)} · {ev.location} · {ev.attendees.length}/
                  {ev.capacity} attendees
                  <span
                    className="card-tag"
                    style={{ marginLeft: "0.5rem", marginBottom: 0 }}
                  >
                    {ev.category}
                  </span>
                </div>
              </div>

              <div className="admin-event-actions">
                <button
                  className="btn btn-outline btn-sm"
                  onClick={() => startEdit(ev)}
                >
                  Edit
                </button>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => {
                    if (window.confirm(`Delete "${ev.title}"?`))
                      onDeleteEvent(ev.id);
                  }}
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
