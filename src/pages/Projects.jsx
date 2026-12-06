import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ErrorState, LoadingState } from "../components/FetchStatus";
import {
  GITHUB_USERNAME,
  LANGUAGE_ORDER,
  REPOS_URL
} from "../config";
import data, { archiveNote } from "../data";
import useFetch from "../hooks/useFetch";
import {
  displayDescription,
  languageClass,
  languageLabel,
  repoNameFromUrl,
  timeAgo
} from "../utils/format";

const pad = (value) => (value < 10 ? `0${value}` : String(value));

const EMPTY = [];

const FEATURED_REPOS = new Set(
  data.projects.map((project) =>
    repoNameFromUrl(project.repo).toLowerCase()
  )
);

const describeRepo = (repo) =>
  repo.description?.trim() ||
  archiveNote(repo.name) ||
  displayDescription(repo.description);

function Projects() {
  const { data: reposData, loading, error, reload } = useFetch(REPOS_URL);
  const [filter, setFilter] = useState("All");

  const repos = Array.isArray(reposData) ? reposData : EMPTY;

  const languages = useMemo(() => {
    const counts = new Map();

    repos.forEach((repo) => {
      const language = languageLabel(repo.language);
      counts.set(language, (counts.get(language) || 0) + 1);
    });

    return Array.from(counts.keys()).sort((a, b) => {
      const aIndex = LANGUAGE_ORDER.indexOf(a);
      const bIndex = LANGUAGE_ORDER.indexOf(b);

      if (aIndex !== -1 || bIndex !== -1) {
        if (aIndex === -1) return 1;
        if (bIndex === -1) return -1;
        return aIndex - bIndex;
      }

      return counts.get(b) - counts.get(a) || a.localeCompare(b);
    });
  }, [repos]);

  const countFor = (language) =>
    language === "All"
      ? repos.length
      : repos.filter((repo) => languageLabel(repo.language) === language)
          .length;

  const visible =
    filter === "All"
      ? repos
      : repos.filter((repo) => languageLabel(repo.language) === filter);

  return (
    <section className="page">
      <div className="page-mast">
        <span>Index — 003</span>
        <span>GitHub archive · live</span>
        <span>
          {loading ? "Fetching…" : `${pad(repos.length)} public repos`}
        </span>
      </div>

      <div className="sheet-head">
        <span className="kicker">Live from the GitHub REST API</span>
        <h1>
          Every repository,
          <br />
          fetched<em>.</em>
        </h1>
        <p>
          This page reads <code>users/{GITHUB_USERNAME}/repos</code> through a
          custom <code>useFetch</code> hook. Filter by language, open a
          repository for its metadata and last three commits, or go straight
          to the source on GitHub.
        </p>
      </div>

      {loading ? (
        <LoadingState label="Loading repositories from GitHub…" />
      ) : null}

      {error && !loading ? (
        <ErrorState
          error={error}
          onRetry={reload}
          title="The repository list did not load."
        />
      ) : null}

      {!loading && !error ? (
        <>
          <div
            className="filter-tabs"
            role="group"
            aria-label="Filter repositories by language"
          >
            {["All", ...languages].map((language) => (
              <button
                key={language}
                type="button"
                className={`filter-tab${
                  filter === language ? " is-active" : ""
                }`}
                aria-pressed={filter === language}
                onClick={() => setFilter(language)}
              >
                {language === "All" ? "All languages" : language}{" "}
                <span className="count">{pad(countFor(language))}</span>
              </button>
            ))}
          </div>

          <div className="archive-block">
            <div className="archive-head">
              <h2>
                Repositories<em>.</em>
              </h2>
              <span className="count">
                {pad(visible.length)} of {pad(repos.length)} · sorted by last
                updated
              </span>
            </div>

            {visible.length ? (
              <div className="archive-table repo-table">
                <div className="ar-head">
                  <span>Repository</span>
                  <span>Description</span>
                  <span>Language</span>
                  <span>Updated</span>
                  <span style={{ textAlign: "right" }}>Links</span>
                </div>

                {visible.map((repo) => {
                  const featured = FEATURED_REPOS.has(
                    repo.name.toLowerCase()
                  );

                  return (
                    <div className="ar-row repo-row" key={repo.id}>
                      <span className="ar-name">
                        <Link to={`/projects/${repo.name}`}>{repo.name}</Link>
                        {featured ? (
                          <span className="featured-mark">Featured plate</span>
                        ) : null}
                      </span>

                      <span className="ar-note">
                        {describeRepo(repo)}
                      </span>

                      <span className="ar-lang">
                        <span
                          className={`lang-dot ${languageClass(repo.language)}`}
                          aria-hidden="true"
                        />
                        {languageLabel(repo.language)}
                      </span>

                      <span className="ar-year">
                        {timeAgo(repo.updated_at)}
                      </span>

                      <span className="ar-links">
                        <Link to={`/projects/${repo.name}`}>Open</Link>
                        <a
                          href={repo.html_url}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Code ↗
                        </a>
                        {repo.homepage ? (
                          <a
                            href={repo.homepage}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            Live ↗
                          </a>
                        ) : null}
                      </span>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="empty-state">
                <p>
                  No public repositories written in {filter} yet. The account
                  may use another language on that project.
                </p>
                <button
                  type="button"
                  className="btn ghost"
                  onClick={() => setFilter("All")}
                >
                  Show all repositories <span className="arrow">↗</span>
                </button>
              </div>
            )}
          </div>

          <div className="api-note">
            <span className="kicker">No token, no build step</span>
            <p>
              Every row above is API data: name, description, language,
              timestamps and links. Requests are cached for five minutes so
              moving between pages does not spend the unauthenticated GitHub
              budget of 60 calls per hour.
            </p>
          </div>
        </>
      ) : null}
    </section>
  );
}

export default Projects;
