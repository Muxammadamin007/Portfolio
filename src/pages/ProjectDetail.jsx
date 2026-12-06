import { useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ErrorState, LoadingState } from "../components/FetchStatus";
import { REPOS_URL, commitsUrl, repoUrl } from "../config";
import data, { archiveNote } from "../data";
import useFetch from "../hooks/useFetch";
import {
  displayDescription,
  firstLine,
  formatDate,
  languageClass,
  languageLabel,
  repoNameFromUrl,
  shortSha,
  timeAgo
} from "../utils/format";

const pad = (value) => (value < 10 ? `0${value}` : String(value));

function ProjectDetail() {
  const { name } = useParams();
  const navigate = useNavigate();

  const repo = useFetch(repoUrl(name));
  const commits = useFetch(commitsUrl(name));
  const repos = useFetch(REPOS_URL);

  const curated = data.projects.find(
    (project) =>
      repoNameFromUrl(project.repo).toLowerCase() === name.toLowerCase()
  );

  useEffect(() => {
    if (repo.data?.name) {
      document.title = `${repo.data.name} · Mukhammadamin Khakimov`;
    }
  }, [repo.data]);

  const commitList = Array.isArray(commits.data) ? commits.data : [];
  const repoList = Array.isArray(repos.data) ? repos.data : [];
  const repoIndex = repoList.findIndex(
    (item) => item.name.toLowerCase() === name.toLowerCase()
  );
  const nextRepo =
    repoList.length > 1 && repoIndex !== -1
      ? repoList[(repoIndex + 1) % repoList.length]
      : null;

  if (repo.loading) {
    return (
      <section className="page">
        <div className="detail-nav">
          <button
            type="button"
            className="text-link"
            onClick={() => navigate(-1)}
          >
            ← Back
          </button>
          <Link to="/projects" className="text-link">
            All repositories ↗
          </Link>
        </div>
        <LoadingState label={`Loading ${name} from GitHub…`} />
      </section>
    );
  }

  if (repo.error) {
    return (
      <section className="page">
        <div className="detail-nav">
          <button
            type="button"
            className="text-link"
            onClick={() => navigate(-1)}
          >
            ← Back
          </button>
          <Link to="/projects" className="text-link">
            All repositories ↗
          </Link>
        </div>

        <ErrorState
          error={repo.error}
          onRetry={repo.reload}
          title={`Could not load “${name}”.`}
        />

        <div className="detail-fallback">
          <Link to="/projects" className="btn ghost">
            ← Back to the archive
          </Link>
        </div>
      </section>
    );
  }

  if (!repo.data) return null;

  const info = repo.data;
  const topics =
    Array.isArray(info.topics) && info.topics.length
      ? info.topics
      : curated?.tags || [];

  const facts = [
    ["Repo ID", info.id],
    ["Created", formatDate(info.created_at)],
    ["Last push", timeAgo(info.pushed_at)],
    ["Size", `${info.size} KB`],
    ["Watchers", info.watchers_count],
    ["Visibility", info.visibility || (info.private ? "Private" : "Public")]
  ];

  return (
    <section className="page">
      <div className="detail-nav">
        <button
          type="button"
          className="text-link"
          onClick={() => navigate(-1)}
        >
          ← Back
        </button>
        <Link to="/projects" className="text-link">
          All repositories ↗
        </Link>
      </div>

      <div className="plate-head">
        <span className="kicker">
          Repository · {languageLabel(info.language)} ·{" "}
          {curated ? "Featured plate" : "GitHub archive"}
        </span>
        <h1>
          {info.name}
          <em>.</em>
        </h1>
        <p className="plate-lede">
          {curated?.longDescription ||
            displayDescription(info.description || archiveNote(info.name))}
        </p>
      </div>

      <div className="spec-grid">
        <div className="spec">
          <span className="k">Language</span>
          <span className="v">
            <span
              className={`lang-dot ${languageClass(info.language)}`}
              aria-hidden="true"
            />
            {languageLabel(info.language)}
          </span>
        </div>
        <div className="spec">
          <span className="k">Stars</span>
          <span className="v">{info.stargazers_count}</span>
        </div>
        <div className="spec">
          <span className="k">Forks</span>
          <span className="v">{info.forks_count}</span>
        </div>
        <div className="spec">
          <span className="k">Last push</span>
          <span className="v">{timeAgo(info.pushed_at)}</span>
        </div>
      </div>

      <div className="detail-cols">
        <article className="detail-main">
          <h2>
            About<em>.</em>
          </h2>
          <div className="prose">
            {curated ? (
              <>
                <p>
                  {displayDescription(
                    info.description || archiveNote(info.name)
                  )}
                </p>
                <p>
                  This repository is one of the six featured plates on the
                  index. The notes below are written by hand; every value in
                  the spec strip, the topics and the commit list is read live
                  from the GitHub API.
                </p>
              </>
            ) : (
              <p>
                A public {languageLabel(info.language)} repository in the
                archive, last pushed {timeAgo(info.pushed_at)}. The three most
                recent commits are listed below; the full history and the
                source live on GitHub.
              </p>
            )}
          </div>

          {topics.length ? (
            <>
              <h2>
                Topics<em>.</em>
              </h2>
              <div className="stack-tags detail-topics">
                {topics.map((topic) => (
                  <span className="tag-pill" key={topic}>
                    {topic}
                  </span>
                ))}
              </div>
            </>
          ) : null}

          <h2>
            Recent commits<em>.</em>
          </h2>

          {commits.loading ? (
            <p className="muted-line">Loading the last three commits…</p>
          ) : null}

          {commits.error && !commits.loading ? (
            <p className="muted-line">
              The commit history did not load.{" "}
              <button
                type="button"
                className="inline-retry"
                onClick={commits.reload}
              >
                Retry ↻
              </button>
            </p>
          ) : null}

          {!commits.loading && !commits.error && commitList.length === 0 ? (
            <p className="muted-line">
              This repository has no commits to show yet.
            </p>
          ) : null}

          {commitList.length ? (
            <ol className="commit-list">
              {commitList.map((commit, index) => {
                const author =
                  commit.author?.login ||
                  commit.commit?.author?.name ||
                  "Unknown author";

                return (
                  <li className="commit-row" key={commit.sha}>
                    <span className="commit-num">{pad(index + 1)}</span>
                    <div className="commit-body">
                      <a
                        className="commit-msg"
                        href={commit.html_url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {firstLine(commit.commit?.message)}
                      </a>
                      <span className="commit-meta">
                        <span className="commit-sha">
                          {shortSha(commit.sha)}
                        </span>
                        <span>{author}</span>
                        <span>{formatDate(commit.commit?.author?.date)}</span>
                      </span>
                    </div>
                    <span className="commit-arrow" aria-hidden="true">
                      ↗
                    </span>
                  </li>
                );
              })}
            </ol>
          ) : null}
        </article>

        <aside className="detail-aside">
          <div className="side-block">
            <span className="kicker">Stack</span>
            <div className="stack-tags">
              <span className="tag-pill">
                {languageLabel(info.language)}
              </span>
              {topics.slice(0, 6).map((topic) => (
                <span className="tag-pill" key={topic}>
                  {topic}
                </span>
              ))}
            </div>
          </div>

          <div className="side-block">
            <span className="kicker">Links</span>
            <a
              className="side-link"
              href={info.html_url}
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub repository ↗
            </a>
            {info.homepage ? (
              <a
                className="side-link"
                href={info.homepage}
                target="_blank"
                rel="noopener noreferrer"
              >
                Live demo ↗
              </a>
            ) : null}
          </div>

          <div className="side-block">
            <span className="kicker">Facts</span>
            <div className="fact-list">
              {facts.map(([label, value]) => (
                <div className="fact-row" key={label}>
                  <span className="k">{label}</span>
                  <span className="v">{value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="side-block">
            <span className="kicker">Index</span>
            <span className="side-note">
              {curated
                ? `Featured plate ${pad(
                    data.projects.indexOf(curated) + 1
                  )} of ${pad(data.projects.length)}.`
                : `Repository ${pad(repoIndex + 1)} of ${pad(
                    repoList.length
                  )} in the live archive.`}{" "}
              {info.open_issues_count} open issue
              {info.open_issues_count === 1 ? "" : "s"}.
            </span>
          </div>
        </aside>
      </div>

      {nextRepo ? (
        <div className="next-project">
          <span className="k">Next repository</span>
          <Link to={`/projects/${nextRepo.name}`} className="next-link">
            {nextRepo.name} <span>↗</span>
          </Link>
        </div>
      ) : null}
    </section>
  );
}

export default ProjectDetail;
