import { useState } from "react";
import { Link } from "react-router-dom";
import EventCard from "../components/EventCard";
import { CATEGORIES } from "../data/seedData";

/**
 * Home
 * Props:
 *   events       – full events array from App state
 *   currentUser  – logged-in user (or null)
 *   onRegister   – (eventId: string) => void
 */
export default function Home({ events, currentUser, onRegister }) {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = events.filter((e) => {
    const matchCat =
      activeCategory === "All" || e.category === activeCategory;
    const matchSearch =
      e.title.toLowerCase().includes(search.toLowerCase()) ||
      e.location.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <>
      {/* ── Hero ── */}
      <div className="hero">
        <p className="hero-eyebrow">✦ Discover Extraordinary Events</p>
        <h1>
          Where <em>moments</em> become<br />memories
        </h1>
        <p>
          Curated experiences across technology, arts, music, and business.
          Find your next unforgettable event.
        </p>
        {!currentUser && (
          <div className="hero-actions">
            <Link to="/register">
              <button className="btn btn-gold">Create Account</button>
            </Link>
            <Link to="/login">
              <button className="btn btn-outline">Sign In</button>
            </Link>
          </div>
        )}
      </div>

      {/* ── Events grid ── */}
      <div className="page">
        {/* Search */}
        <div className="search-bar">
          <span className="search-icon">🔍</span>
          <input
            className="search-input"
            placeholder="Search events or locations…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Category chips */}
        <div className="filter-row">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              className={`filter-chip ${activeCategory === cat ? "active" : ""}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Section header */}
        <div className="section-hdr">
          <h2>Upcoming Events</h2>
          <div className="section-line" />
          <span style={{ color: "var(--muted)", fontSize: "0.83rem", whiteSpace: "nowrap" }}>
            {filtered.length} result{filtered.length !== 1 ? "s" : ""}
          </span>
        </div>

        {/* Grid or empty state */}
        {filtered.length === 0 ? (
          <div className="empty">
            <div className="empty-icon">🔭</div>
            <h3>No events found</h3>
            <p>Try adjusting your search or filter.</p>
          </div>
        ) : (
          <div className="grid-3">
            {filtered.map((event) => (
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
    </>
  );
}
