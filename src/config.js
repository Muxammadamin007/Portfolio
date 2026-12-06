/* ============================================================
   GitHub API configuration
   One place for the account, the endpoints and the order in
   which languages should appear in the filter bar.
   ============================================================ */

export const GITHUB_USERNAME = "Muxammadamin007";

export const GITHUB_API = "https://api.github.com";

export const GITHUB_PROFILE = `https://github.com/${GITHUB_USERNAME}`;

export const PROFILE_URL = `${GITHUB_API}/users/${GITHUB_USERNAME}`;

/* The homework asks for the account's repositories. One hundred is the
   largest page GitHub allows, which keeps the whole archive in one
   request (the account currently has far fewer than that). */
export const REPOS_URL =
  `${GITHUB_API}/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=100`;

export const repoUrl = (name) =>
  `${GITHUB_API}/repos/${GITHUB_USERNAME}/${encodeURIComponent(name)}`;

export const commitsUrl = (name) => `${repoUrl(name)}/commits?per_page=3`;

/* Preferred order for the language filter. Any language that is not in
   this list still appears after these, sorted by repository count. */
export const LANGUAGE_ORDER = [
  "JavaScript",
  "HTML",
  "CSS",
  "TypeScript",
  "Python"
];
