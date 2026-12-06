import { PROFILE_URL } from "../config";
import data from "../data";
import useFetch from "../hooks/useFetch";
import { formatDate } from "../utils/format";

const pad = (value) => (value < 10 ? `0${value}` : String(value));

function normalizeUrl(value) {
  if (!value) return "";
  return /^https?:\/\//i.test(value) ? value : `https://${value}`;
}

function About() {
  const profile = data.profile;
  const { data: github, loading, error, reload } = useFetch(PROFILE_URL);

  const live = github || {};
  const name = (live.name || profile.fullName).trim();
  const login = live.login || "Muxammadamin007";
  const avatar = live.avatar_url || profile.photo;
  const bio = live.bio || profile.bio;
  const location = live.location || profile.location;

  const stats = [
    ["Followers", live.followers],
    ["Following", live.following],
    ["Public repos", live.public_repos],
    ["Public gists", live.public_gists]
  ];

  return (
    <section className="page">
      <div className="page-mast">
        <span>Index — 002</span>
        <span>Profile · GitHub API</span>
        <span>{location}</span>
      </div>

      <div className="sheet-head">
        <span className="kicker">The profile sheet</span>
        <h1>
          A student,
          <br />a builder<em>.</em>
        </h1>
        <p>{profile.longBio}</p>

        <div className={`profile-source${error ? " is-error" : ""}`}>
          <span className="source-dot" aria-hidden="true" />
          <span>
            {loading
              ? "Contacting api.github.com for the live profile…"
              : null}
            {!loading && !error ? (
              <>
                Loaded from <code>/users/{login}</code> ·{" "}
                <strong>{live.followers}</strong> followers
              </>
            ) : null}
            {error ? (
              <>GitHub profile unavailable — showing the local copy.</>
            ) : null}
          </span>
          {error ? (
            <button
              type="button"
              className="inline-retry"
              onClick={reload}
            >
              Retry ↻
            </button>
          ) : null}
        </div>
      </div>

      <div className="profile-grid">
        <figure className="plate">
          <img src={avatar} alt={`Portrait of ${name}`} />
          <figcaption>
            <span>{live.avatar_url ? "GitHub avatar" : "Plate 01"}</span>
            <span>@{login}</span>
          </figcaption>
        </figure>

        <div className="profile-body">
          <div className="data-list">
            <div className="data-row">
              <span className="k">Name</span>
              <span className="v">{name}</span>
            </div>
            <div className="data-row">
              <span className="k">GitHub</span>
              <span className="v">
                <a
                  href={live.html_url || profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  @{login} ↗
                </a>
              </span>
            </div>
            <div className="data-row">
              <span className="k">Followers</span>
              <span className="v">
                {loading ? "Loading…" : live.followers ?? "—"}
              </span>
            </div>
            <div className="data-row">
              <span className="k">Following</span>
              <span className="v">
                {loading ? "Loading…" : live.following ?? "—"}
              </span>
            </div>
            <div className="data-row">
              <span className="k">Public repos</span>
              <span className="v">
                {loading ? "Loading…" : live.public_repos ?? "—"}
              </span>
            </div>
            <div className="data-row">
              <span className="k">Location</span>
              <span className="v">{location}</span>
            </div>
            <div className="data-row">
              <span className="k">Joined GitHub</span>
              <span className="v">
                {loading ? "Loading…" : formatDate(live.created_at)}
              </span>
            </div>
            {live.blog ? (
              <div className="data-row">
                <span className="k">Website</span>
                <span className="v">
                  <a
                    href={normalizeUrl(live.blog)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {live.blog} ↗
                  </a>
                </span>
              </div>
            ) : null}
            <div className="data-row">
              <span className="k">Student ID</span>
              <span className="v">{profile.studentId}</span>
            </div>
            <div className="data-row">
              <span className="k">University</span>
              <span className="v">{profile.university}</span>
            </div>
          </div>

          <div className="prose">
            <p>{bio}</p>
            <p>
              I study at {profile.university} and spend the rest of my time
              rebuilding old exercises until they make sense. The projects on
              this site started as coursework; the archive is everything else
              that did not fit in a single week. The portrait and the numbers
              above are read from the public GitHub profile every time this
              page opens.
            </p>
          </div>
        </div>
      </div>

      <div className="vitals profile-vitals">
        {stats.map(([label, value]) => (
          <div className="vital" key={label}>
            <span className="value">
              {loading ? "…" : value ?? "—"}
            </span>
            <span className="label">{label}</span>
            <span className="note">
              {error ? "Local fallback" : "Live from GitHub"}
            </span>
          </div>
        ))}
      </div>

      <div className="about-cols">
        <section>
          <div className="col-head">
            <h2>Education</h2>
            <span className="count">{pad(data.education.length)} entries</span>
          </div>

          <div className="edu-list">
            {data.education.map((item) => (
              <div className="edu-item" key={item.place}>
                <span className="edu-period">{item.period}</span>
                <div className="edu-main">
                  <h3>{item.place}</h3>
                  <p className="detail">{item.detail}</p>
                  <p className="note">{item.note}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section>
          <div className="col-head">
            <h2>Toolkit</h2>
            <span className="count">{pad(data.skills.length)} groups</span>
          </div>

          <div className="skill-list">
            {data.skills.map((group) => (
              <div className="skill-item" key={group.group}>
                <span className="skill-icon">{group.icon}</span>
                <div>
                  <h3>{group.group}</h3>
                  <div className="skill-tags">
                    {group.items.map((item) => (
                      <span className="tag-pill" key={item}>
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <div className="timeline">
        {data.timeline.map((item) => (
          <div className="tl-item" key={item.year}>
            <span className="tl-year">{item.year}</span>
            <h3>{item.title}</h3>
            <p>{item.body}</p>
          </div>
        ))}
      </div>

      <div className="principles">
        <div className="section-head">
          <div>
            <span className="kicker">How I work</span>
            <h2>
              Four rules<em>.</em>
            </h2>
          </div>
          <span className="side">
            Applied to every project
            <br />
            on this page
          </span>
        </div>

        <div className="principles-grid">
          {data.principles.map((item) => (
            <div className="principle" key={item.number}>
              <span className="num">{item.number}</span>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default About;
