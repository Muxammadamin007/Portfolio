import { formatDate } from "../utils/format";

/* ============================================================
   Shared loading and error panels for the GitHub requests.
   Every API-driven page uses the same pair so a failed request
   always looks like part of the design, not a blank screen.
   ============================================================ */

function describeError(error) {
  if (!error) return "The request did not finish.";

  if (error.status === 404) {
    return "GitHub could not find that resource. It may have been renamed, deleted or made private.";
  }

  if (error.status === 403 || error.status === 429) {
    const reset = error.rateLimitReset
      ? ` The unauthenticated limit resets around ${formatDate(
          new Date(Number(error.rateLimitReset) * 1000)
        )}.`
      : "";

    return `The unauthenticated GitHub API rate limit was reached (60 requests per hour per address).${reset}`;
  }

  return error.message || "The request did not finish.";
}

export function LoadingState({ label = "Fetching from GitHub…" }) {
  return (
    <div className="fetch-state" role="status" aria-live="polite">
      <span className="state-kicker">api.github.com</span>
      <h2>{label}</h2>
      <div className="load-track" aria-hidden="true">
        <span />
      </div>
    </div>
  );
}

export function ErrorState({
  error,
  onRetry,
  title = "That request did not finish."
}) {
  return (
    <div className="fetch-state is-error" role="alert">
      <span className="state-kicker">Request failed</span>
      <h2>{title}</h2>
      <p>{describeError(error)}</p>
      {onRetry ? (
        <button type="button" className="btn ghost" onClick={onRetry}>
          Try again <span className="arrow">↻</span>
        </button>
      ) : null}
    </div>
  );
}
