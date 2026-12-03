
import { useState, useEffect } from "react";
import { NavLink, Outlet } from "react-router-dom";
import Preloader from "./Preloader";
function Layout() {
  const [theme, setTheme] = useState("light");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const navItems = [
    { path: "/", label: "HOME", end: true },
    { path: "/about", label: "ABOUT" },
    { path: "/projects", label: "PROJECTS" },
    { path: "/contact", label: "CONTACT" }
  ];

  return (
    <>
      <Preloader />
      <nav className="nav">
        <div className="wrap nav-inner">
          <NavLink to="/" className="brand">
            MK<span>.</span>
          </NavLink>

          <div className={`nav-links ${menuOpen ? "open" : ""}`}>
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.end}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </NavLink>
            ))}
          </div>

          <div className="nav-right">
            <button
              className="icon-btn"
              onClick={() =>
                setTheme(theme === "light" ? "dark" : "light")
              }
            >
              {theme === "light" ? "☾" : "☀"}
            </button>

            <button
              className="menu-btn"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? "✕" : "☰"}
            </button>
          </div>
        </div>
      </nav>

      <main>
        <Outlet />
      </main>

      <footer>
        <div className="wrap footer-inner">
          <span>© {new Date().getFullYear()} Mukhammadamin Khakimov</span>
          <div className="footer-links">
            <a href="https://github.com/Muxammadamin007" target="_blank" rel="noreferrer">GITHUB ↗</a>
            <a href="mailto:muxammadaminxakimov@gmail.com">EMAIL ↗</a>
          </div>
        </div>
      </footer>
    </>
  );
}

export default Layout;
