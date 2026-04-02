const TMDB_IMAGE_BASE = "https://image.tmdb.org/t/p/w500";

/** Map of app language labels → TMDB language codes for fallback searches */
const LANGUAGE_CODES: Record<string, string> = {
  Malayalam: "ml",
  Tamil: "ta",
  Telugu: "te",
  Kannada: "kn",
  Hindi: "hi",
};

interface TMDBMovie {
  title: string;
  original_title: string;
  release_date?: string;
  poster_path: string | null;
}

interface TMDBSearchResult {
  results: TMDBMovie[];
}

/** Fetch with simple retry logic to handle transient ECONNRESET / network errors */
async function fetchWithRetry(
  url: string,
  options: RequestInit,
  retries = 3,
  delayMs = 400
): Promise<Response> {
  for (let attempt = 0; attempt < retries; attempt++) {
    try {
      const res = await fetch(url, options);
      return res;
    } catch (err) {
      if (attempt < retries - 1) {
        await new Promise((r) => setTimeout(r, delayMs * (attempt + 1)));
      } else {
        throw err;
      }
    }
  }
  throw new Error("fetchWithRetry: unreachable");
}

/**
 * Search TMDB for a movie and return the best matching poster URL.
 *
 * Strategy (TMDB API best practices):
 *  1. Search WITHOUT a language filter first — this searches original, translated
 *     AND alternative titles, giving the best recall for Indian films.
 *  2. Pick the first result that actually has a poster_path.
 *  3. If nothing found, try again with the native language code (if known).
 *  4. Retry up to 3 times on network errors.
 */
export async function getPosterUrl(
  title: string,
  language?: string
): Promise<string | null> {
  const token = process.env.TMDB_READACCESS_TOKEN;
  if (!token) return null;

  const headers: HeadersInit = { Authorization: `Bearer ${token}` };

  const findPoster = (results: TMDBMovie[]): string | null => {
    // Prefer a result with a poster; fall back to first result if any have one
    for (const movie of results) {
      if (movie.poster_path) {
        return `${TMDB_IMAGE_BASE}${movie.poster_path}`;
      }
    }
    return null;
  };

  try {
    // --- Pass 1: search without language filter (hits original + alt titles) ---
    const url1 = `https://api.themoviedb.org/3/search/movie?query=${encodeURIComponent(
      title
    )}&include_adult=false&page=1`;
    const res1 = await fetchWithRetry(url1, { headers });
    if (res1.ok) {
      const data1: TMDBSearchResult = await res1.json();
      const poster = findPoster(data1.results ?? []);
      if (poster) return poster;
    }

    // --- Pass 2: if a native language is known, search with that language ---
    const langCode = language ? LANGUAGE_CODES[language] : undefined;
    if (langCode) {
      const url2 = `https://api.themoviedb.org/3/search/movie?query=${encodeURIComponent(
        title
      )}&language=${langCode}&include_adult=false&page=1`;
      const res2 = await fetchWithRetry(url2, { headers });
      if (res2.ok) {
        const data2: TMDBSearchResult = await res2.json();
        const poster = findPoster(data2.results ?? []);
        if (poster) return poster;
      }
    }

    return null;
  } catch {
    return null;
  }
}

export { TMDB_IMAGE_BASE };
