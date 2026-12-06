import { Link } from "react-router-dom";
import data from "../data";
import { repoNameFromUrl } from "../utils/format";

const pad = (value) => (value < 10 ? `0${value}` : String(value));

function Home() {
  const profile = data.profile;
  const archiveCount = data.archive.length;

  const languages = [];
  data.archive.forEach((item) => {
    if (item.language && item.language !== "—" && !languages.includes(item.language)) {
      languages.push(item.language);
    }
  });

  const words = data.skills.flatMap((group) => group.items);
  words.push("React Router", "GitHub Pages", "REST APIs", "Responsive Design");

  return (
    <section className="page">
      <div className="page-mast">
        <span>Index — 001</span>
        <span>Selected works &amp; notes</span>
        <span>2026</span>
      </div>

      <div className="home-hero">
        <div>
          <p className="kicker">Computer engineering · Web development</p>

          <h1 className="home-title">
            <span className="line-1">{profile.firstName}</span>
            <span className="line-2">
              <em>{profile.lastName}</em>
              <span className="dot">.</span>
            </span>
          </h1>

          <p className="home-lead">
            I&apos;m a <strong>web developer</strong> studying computer engineering at
            <strong> {profile.university}</strong>. I build interfaces with React,
            connect them to small backends, and care about how they behave on a
            phone as much as on a monitor.
          </p>

          <div className="home-actions">
            <Link to="/projects" className="btn solid">
              View the archive <span className="arrow">↗</span>
            </Link>
            <Link to="/about" className="btn ghost">
              Read the profile <span className="arrow">↘</span>
            </Link>
          </div>
        </div>

        <aside className="id-card" aria-label="Student card">
          <div className="id-top">
            <span>Student ID</span>
            <span>{profile.studentId}</span>
          </div>

          <div className="id-photo">
            <img src={profile.photo} alt={`Portrait of ${profile.fullName}`} />
          </div>

          <div className="id-rows">
            <div className="id-row">
              <span className="k">Name</span>
              <span className="v">{profile.fullName}</span>
            </div>
            <div className="id-row">
              <span className="k">Role</span>
              <span className="v">{profile.role}</span>
            </div>
            <div className="id-row">
              <span className="k">Focus</span>
              <span className="v">{profile.focus.join(" · ")}</span>
            </div>
            <div className="id-row">
              <span className="k">From</span>
              <span className="v">{profile.origin}</span>
            </div>
          </div>

          <div className="id-foot">
            <span>Valid 2025 — 2029</span>
            <span className="live-dot">Active</span>
          </div>
          <div className="barcode" aria-hidden="true" />
        </aside>
      </div>

      <div className="vitals">
        {data.stats.map((stat) => (
          <div className="vital" key={stat.label}>
            <span className="value">{stat.value}</span>
            <span className="label">{stat.label}</span>
            <span className="note">{stat.note}</span>
          </div>
        ))}
      </div>

      <div className="now-line">
        <span className="tag">Now</span>
        <span>{profile.currently}</span>
        <span style={{ marginLeft: "auto", color: "var(--faint)" }}>
          {profile.availability}
        </span>
      </div>

      <div className="contents">
        <div className="contents-head">
          <span>Contents</span>
          <span>03 sections</span>
        </div>

        <Link to="/about" className="contents-row">
          <span className="c-num">01</span>
          <span className="c-title">Profile</span>
          <span className="c-desc">Education, toolkit, timeline and how I work</span>
          <span className="c-arrow">↗</span>
        </Link>

        <Link to="/projects" className="contents-row">
          <span className="c-num">02</span>
          <span className="c-title">Archive</span>
          <span className="c-desc">
            Six featured projects and {archiveCount} public repositories
          </span>
          <span className="c-arrow">↗</span>
        </Link>

        <Link to="/contact" className="contents-row">
          <span className="c-num">03</span>
          <span className="c-title">Correspondence</span>
          <span className="c-desc">Email, GitHub and a controlled contact form</span>
          <span className="c-arrow">↗</span>
        </Link>
      </div>

      <div className="work-index">
        <div className="section-head">
          <div>
            <span className="kicker">01 — Selected work</span>
            <h2>
              The archive<em>.</em>
            </h2>
          </div>
          <span className="side">
            {data.projects.length} featured projects
            <br />
            {archiveCount} public repositories
          </span>
        </div>

        <ol className="work-list">
          {data.projects.map((project, index) => (
            <li key={project.id}>
              <Link
                to={`/projects/${repoNameFromUrl(project.repo)}`}
                className="work-row"
              >
                <span className="w-num">{pad(index + 1)}</span>
                <span className="w-title">{project.title}</span>
                <span className="w-meta">
                  {project.label} · {project.year}
                </span>
                <span className="w-arrow">↗</span>
              </Link>
            </li>
          ))}
        </ol>
      </div>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {words.concat(words).map((word, index) => (
            <span className="marquee-item" key={`${word}-${index}`}>
              {word}
            </span>
          ))}
        </div>
      </div>

      <div className="github-strip">
        <div>
          <span className="kicker">Open source · GitHub</span>
          <div className="big">
            {archiveCount} public
            <br />
            <em>repositories.</em>
          </div>
          <p>
            Coursework, experiments and the projects on this page — all public.
            The complete list, with live links where they exist, is on the
            projects page.
          </p>
          <div className="home-actions">
            <a
              className="btn ghost"
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open GitHub <span className="arrow">↗</span>
            </a>
          </div>
        </div>

        <div className="lang-list">
          {languages.map((language) => (
            <span className="lang" key={language}>
              {language}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Home;
