import { useCallback, useEffect, useState } from "react";

/* ============================================================
   useFetch — one hook for every GitHub request.

   Returns { data, loading, error, reload }.

   - AbortController cancels a request when the URL changes or the
     component unmounts, so a slow response cannot overwrite a newer one.
   - fetch() resolves on 4xx/5xx, so res.ok is checked by hand.
   - 204 No Content has no body; res.json() would throw.
   - Successful responses are cached in memory for five minutes. The
     unauthenticated GitHub API allows 60 requests per hour, and moving
     between the archive, a repository and the profile should not spend
     that budget twice. `reload()` bypasses the cache.
   ============================================================ */

const CACHE_TTL = 5 * 60 * 1000;
const cache = new Map();

function readCache(url) {
  if (!url) return null;

  const entry = cache.get(url);
  if (!entry) return null;

  if (Date.now() - entry.savedAt > CACHE_TTL) {
    cache.delete(url);
    return null;
  }

  return entry.data;
}

export default function useFetch(url) {
  const [state, setState] = useState(() => ({
    url,
    data: readCache(url)
  }));
  const [loading, setLoading] = useState(Boolean(url) && !readCache(url));
  const [error, setError] = useState(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    if (!url) {
      setState({ url, data: null });
      setLoading(false);
      setError(null);
      return;
    }

    const cached = reloadKey === 0 ? readCache(url) : null;

    if (cached) {
      setState({ url, data: cached });
      setLoading(false);
      setError(null);
      return;
    }

    const controller = new AbortController();

    setLoading(true);
    setError(null);

    fetch(url, {
      signal: controller.signal,
      headers: { Accept: "application/vnd.github+json" }
    })
      .then((res) => {
        if (!res.ok) {
          const failure = new Error(
            `HTTP ${res.status} ${res.statusText}`.trim()
          );
          failure.status = res.status;
          failure.rateLimitReset = res.headers.get("x-ratelimit-reset");
          throw failure;
        }

        if (res.status === 204) return null;

        return res.json();
      })
      .then((json) => {
        cache.set(url, { data: json, savedAt: Date.now() });
        setState({ url, data: json });
        setLoading(false);
      })
      .catch((err) => {
        if (err.name === "AbortError") return;
        setError(err);
        setLoading(false);
      });

    return () => controller.abort();
  }, [url, reloadKey]);

  const reload = useCallback(() => {
    if (url) cache.delete(url);
    setReloadKey((key) => key + 1);
  }, [url]);

  /* While a new URL is loading, hide the previous URL's data so a
     repository page never flashes the repository that came before it. */
  const data = state.url === url ? state.data : readCache(url);

  return { data, loading, error, reload };
}
