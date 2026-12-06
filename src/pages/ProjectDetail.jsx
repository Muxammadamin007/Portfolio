import { Link, useNavigate, useParams } from "react-router-dom";
import data from "../data";

const pad = (value) => (value < 10 ? `0${value}` : String(value));

function ProjectDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const project = data.projects.find((item) => item.id === id);

  if (!project) {
    return (
      <section className="page">
        <div className="nf">
          <div>
            <span className="kicker">Error — unknown plate</span>
            <div className="nf-code">404</div>
            <h1>
              No project with that id<em>.</em>
            </h1>
            <p>
              “{id}” is not in the data file. It may have been renamed or
              removed from the archive.
            </p>
            <Link to="/projects" className="btn solid">
              Back to the archive <span className="arrow">↗</span>
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const index = data.projects.indexOf(project);
  const next = data.projects[(index + 1) % data.projects.length];

  return (
    <section className="page">
      <div className="detail-nav">
        <button
          type="button"
          className="text-link"
          onClick={() => navigate(-1)}
          style={{ background: "transparent", border: 0, padding: 0, cursor: "pointer" }}
        >
          ← Back
        </button>
        <Link to="/projects" className="text-link">
          All projects ↗
        </Link>
      </div>

      <div className="plate-head">
        <span className="kicker">
          Plate {pad(index + 1)} · {project.label} · {project.year}
        </span>
        <h1>
          {project.title}
          <em>.</em>
        </h1>
        <p className="plate-lede">{project.description}</p>
      </div>

      <div className="spec-grid">
        <div className="spec">
          <span className="k">Role</span>
          <span className="v">{project.role}</span>
        </div>
        <div className="spec">
          <span className="k">Status</span>
          <span className="v">{project.status}</span>
        </div>
        <div className="spec">
          <span className="k">Year</span>
          <span className="v">{project.year}</span>
        </div>
        <div className="spec">
          <span className="k">Stack</span>
          <span className="v">{project.tags.join(", ")}</span>
        </div>
      </div>

      <div className="detail-cols">
        <article className="detail-main">
          <div className="prose">
            <p>{project.longDescription}</p>
          </div>

          <h2>
            Notes<em>.</em>
          </h2>
          <ol className="notes">
            {project.highlights.map((item, noteIndex) => (
              <li key={item}>
                <span className="n-num">{pad(noteIndex + 1)}</span>
                <span>{item}</span>
              </li>
            ))}
          </ol>
        </article>

        <aside className="detail-aside">
          <div className="side-block">
            <span className="kicker">Stack</span>
            <div className="stack-tags">
              {project.tags.map((tag) => (
                <span className="tag-pill" key={tag}>
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="side-block">
            <span className="kicker">Links</span>
            {project.demo ? (
              <a
                className="side-link"
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
              >
                Live project ↗
              </a>
            ) : null}
            <a
              className="side-link"
              href={project.repo}
              target="_blank"
              rel="noopener noreferrer"
            >
              Source code ↗
            </a>
          </div>

          <div className="side-block">
            <span className="kicker">Index</span>
            <span style={{ color: "var(--mut)", fontSize: "11px", lineHeight: 1.7 }}>
              {pad(index + 1)} of {pad(data.projects.length)} featured projects.{" "}
              {data.archive.length} repositories in the full archive.
            </span>
          </div>
        </aside>
      </div>

      <div className="next-project">
        <span className="k">Next project</span>
        <Link to={`/projects/${next.id}`} className="next-link">
          {next.title} <span>↗</span>
        </Link>
      </div>
    </section>
  );
}

export default ProjectDetail;
