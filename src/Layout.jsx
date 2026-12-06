import { useEffect, useMemo, useRef, useState } from "react";
import { Link, NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import data from "./data";
import Preloader from "./Preloader";
import { repoNameFromUrl } from "./utils/format";

const NAV_ITEMS = [
  { to: "/", label: "Home", number: "01", end: true },
  { to: "/about", label: "About", number: "02" },
  { to: "/projects", label: "Projects", number: "03" },
  { to: "/contact", label: "Contact", number: "04" }
];

const YEAR = new Date().getFullYear();

/* ---------- Command palette (Ctrl/Cmd + K) ---------- */

function CommandPalette({ open, onClose }) {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [cursor, setCursor] = useState(0);
  const inputRef = useRef(null);

  const items = useMemo(() => {
    const base = [
      { label: "Home", hint: "Index", to: "/" },
      { label: "About", hint: "Profile", to: "/about" },
      { label: "Projects", hint: "Archive", to: "/projects" },
      { label: "Contact", hint: "Correspondence", to: "/contact" }
    ];

    data.projects.forEach((project) => {
      base.push({
        label: project.title,
        hint: `${project.label} · ${project.year}`,
        to: `/projects/${repoNameFromUrl(project.repo)}`
      });
    });

    return base;
  }, []);

  const needle = query.trim().toLowerCase();
  const results = needle
    ? items.filter(
        (item) =>
          item.label.toLowerCase().includes(needle) ||
          item.hint.toLowerCase().includes(needle)
      )
    : items;

  useEffect(() => {
    if (!open) return;
    setQuery("");
    setCursor(0);
    const timer = setTimeout(() => inputRef.current?.focus(), 30);
    return () => clearTimeout(timer);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  useEffect(() => {
    if (cursor > results.length - 1) {
      setCursor(Math.max(0, results.length - 1));
    }
  }, [results.length, cursor]);

  if (!open) return null;

  function go(to) {
    onClose();
    navigate(to);
  }

  function handleKeyDown(event) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setCursor((value) => Math.min(value + 1, results.length - 1));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setCursor((value) => Math.max(value - 1, 0));
    } else if (event.key === "Enter") {
      event.preventDefault();
      if (results[cursor]) go(results[cursor].to);
    } else if (event.key === "Escape") {
      onClose();
    }
  }

  return (
    <div
      className="cmd-overlay"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className="cmd-panel"
        role="dialog"
        aria-modal="true"
        aria-label="Quick navigation"
      >
        <div className="cmd-input-row">
          <span className="cmd-prompt">›</span>
          <input
            ref={inputRef}
            className="cmd-input"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Jump to a page or project…"
            aria-label="Search pages and projects"
          />
          <span className="cmd-esc">ESC</span>
        </div>

        <ul className="cmd-list">
          {results.length ? (
            results.map((item, index) => (
              <li key={item.to}>
                <button
                  type="button"
                  className={`cmd-item${index === cursor ? " is-active" : ""}`}
                  onMouseEnter={() => setCursor(index)}
                  onClick={() => go(item.to)}
                >
                  <span className="cmd-item-label">{item.label}</span>
                  <span className="cmd-item-hint">{item.hint}</span>
                </button>
              </li>
            ))
          ) : (
            <li className="cmd-empty">No matches for “{query}”.</li>
          )}
        </ul>

        <div className="cmd-foot">
          <span>↑↓ NAVIGATE</span>
          <span>↵ OPEN</span>
          <span>ESC CLOSE</span>
        </div>
      </div>
    </div>
  );
}

/* ---------- Layout ---------- */

function Layout() {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const location = useLocation();
  const profile = data.profile;

  useEffect(() => {
    function onKeyDown(event) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setPaletteOpen((value) => !value);
      }
      if (event.key === "Escape") {
        setPaletteOpen(false);
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    setPaletteOpen(false);
  }, [location.pathname]);

  return (
    <>
      <Preloader />

      <div className="shell">
        <header className="masthead">
          <div className="mast-top">
            <span>{profile.fullName}</span>
            <span>Portfolio — Vol. 02 / 2026</span>
            <span>
              {profile.university} · {profile.location}
            </span>
          </div>

          <div className="mast-main">
            <Link to="/" className="mark" aria-label="Home">
              M<em>/</em>K
            </Link>

            <nav className="mast-nav" aria-label="Main navigation">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `nav-link${isActive ? " active" : ""}`
                  }
                >
                  <span className="nav-num">{item.number}</span>
                  {item.label}
                </NavLink>
              ))}
            </nav>

            <button
              type="button"
              className="cmd-trigger"
              onClick={() => setPaletteOpen(true)}
              aria-haspopup="dialog"
            >
              <span className="cmd-key">⌘K</span>
              <span className="cmd-label">Index</span>
            </button>
          </div>
        </header>

        <main className="stage">
          <Outlet />
        </main>

        <footer className="colophon">
          <div className="colophon-grid">
            <div>
              <div className="brand">
                Khakimov<em>.</em>
              </div>
              <p>{profile.tagline}</p>
            </div>

            <div>
              <span className="label">Elsewhere</span>
              <div className="colophon-links">
                <a href={profile.github} target="_blank" rel="noopener noreferrer">
                  GitHub ↗
                </a>
                <a href={profile.instagram} target="_blank" rel="noopener noreferrer">
                  Instagram ↗
                </a>
                <a href={`mailto:${profile.email}`}>Email ↗</a>
              </div>
            </div>

            <div className="colophon-note">
              <span className="label">Colophon</span>
              Set in Instrument Serif &amp; Space Grotesk.
              <br />
              Built with React &amp; React Router.
              <br />© {YEAR} {profile.fullName}.
            </div>
          </div>
        </footer>
      </div>

      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
    </>
  );
}

export default Layout;
