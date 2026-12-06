import { useState } from "react";
import { Link } from "react-router-dom";
import data from "../data";

const pad = (value) => (value < 10 ? `0${value}` : String(value));

function Projects() {
  const [filter, setFilter] = useState("all");

  const categories = [{ key: "all", label: "All work" }];
  data.projects.forEach((project) => {
    if (!categories.some((category) => category.key === project.category)) {
      categories.push({ key: project.category, label: project.label });
    }
  });

  const countFor = (key) =>
    key === "all"
      ? data.projects.length
      : data.projects.filter((project) => project.category === key).length;

  const visible = data.projects.filter(
    (project) => filter === "all" || project.category === filter
  );

  return (
    <section className="page">
      <div className="page-mast">
        <span>Index — 003</span>
        <span>The archive</span>
        <span>
          {pad(data.projects.length)} featured · {data.archive.length} repos
        </span>
      </div>

      <div className="sheet-head">
        <span className="kicker">Selected work · 2024 — 2026</span>
        <h1>
          Built, broken,
          <br />
          rebuilt<em>.</em>
        </h1>
        <p>
          Six projects documented in detail, followed by every public
          repository on the account. Filter the featured work by type, then
          open a project for the full story.
        </p>
      </div>

      <div className="filter-tabs" role="group" aria-label="Filter projects">
        {categories.map((category) => (
          <button
            key={category.key}
            type="button"
            className={`filter-tab${filter === category.key ? " is-active" : ""}`}
            aria-pressed={filter === category.key}
            onClick={() => setFilter(category.key)}
          >
            {category.label} <span className="count">{pad(countFor(category.key))}</span>
          </button>
        ))}
      </div>

      {visible.length ? (
        <ol className="featured-list">
          {visible.map((project) => {
            const index = data.projects.indexOf(project) + 1;
            return (
              <li key={project.id}>
                <Link to={`/projects/${project.id}`} className="featured-row">
                  <span className="f-num">{pad(index)}</span>
                  <span>
                    <span className="f-title">{project.title}</span>
                    <span className="f-desc">{project.description}</span>
                  </span>
                  <span className="f-meta">
                    <span className="cat">{project.label}</span>
                    <span>{project.year}</span>
                    <span>{project.tags.slice(0, 2).join(" · ")}</span>
                  </span>
                  <span className="f-arrow">↗</span>
                </Link>
              </li>
            );
          })}
        </ol>
      ) : (
        <div className="empty-state">No projects in this category yet.</div>
      )}

      <div className="archive-block">
        <div className="archive-head">
          <h2>
            GitHub archive<em>.</em>
          </h2>
          <span className="count">
            {data.archive.length} public repositories · since 2024
          </span>
        </div>

        <div className="archive-table">
          <div className="ar-head">
            <span>Repository</span>
            <span>Note</span>
            <span>Stack</span>
            <span>Year</span>
            <span style={{ textAlign: "right" }}>Links</span>
          </div>

          {data.archive.map((item) => (
            <div className="ar-row" key={item.name}>
              <span className="ar-name">{item.name}</span>
              <span className="ar-note">{item.note}</span>
              <span className="ar-lang">{item.language}</span>
              <span className="ar-year">{item.year}</span>
              <span className="ar-links">
                {item.demo ? (
                  <a href={item.demo} target="_blank" rel="noopener noreferrer">
                    Live ↗
                  </a>
                ) : (
                  <span className="muted">—</span>
                )}
                <a href={item.repo} target="_blank" rel="noopener noreferrer">
                  Code ↗
                </a>
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
