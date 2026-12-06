import { useEffect } from "react";
import { Link, Route, Routes, useLocation } from "react-router-dom";

import data from "./data";
import Layout from "./Layout";
import Home from "./pages/Home";
import About from "./pages/About";
import Projects from "./pages/Projects";
import ProjectDetail from "./pages/ProjectDetail";
import Contact from "./pages/Contact";

function NotFound() {
  return (
    <section className="page">
      <div className="nf">
        <div>
          <span className="kicker">Error — route not found</span>
          <div className="nf-code">404</div>
          <h1>
            This page is not in the index<em>.</em>
          </h1>
          <p>
            The URL you opened does not match any route in this application.
            The catch-all <code>path="*"</code> route caught it.
          </p>
          <Link to="/" className="btn solid">
            Return to index <span className="arrow">↗</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

function RouteEffects() {
  const location = useLocation();

  useEffect(() => {
    const map = {
      "/": "Index",
      "/about": "Profile",
      "/projects": "Archive",
      "/contact": "Contact"
    };

    let page = map[location.pathname];

    if (!page && location.pathname.startsWith("/projects/")) {
      const id = location.pathname.replace("/projects/", "");
      const project = data.projects.find((item) => item.id === id);
      page = project ? project.title : "Not found";
    }

    document.title = `${page ? `${page} · ` : ""}Mukhammadamin Khakimov`;

    if (!location.hash) {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [location.pathname, location.hash]);

  return null;
}

function App() {
  return (
    <>
      <RouteEffects />
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="projects" element={<Projects />} />
          <Route path="projects/:id" element={<ProjectDetail />} />
          <Route path="contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
