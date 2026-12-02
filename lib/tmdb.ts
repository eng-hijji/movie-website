import { movieGenres, movieSortOptions } from "./movie-options";
import { cacheLife } from "next/cache";

const BASE = "https://api.themoviedb.org/3";
const REQUEST_TIMEOUT_MS = 8_000;
const MAX_ATTEMPTS = 2;
// https://api.themoviedb.org/3/movie/157336?api_key=process.env.TMDB_API_KEY&append_to_response=credits,videos,similar
export type MovieSearchParams = {
  q?: string | string[];
  genre?: string | string[];
  sort?: string | string[];
  page?: string | string[];
};

export type TmdbMovie = {
  id: number;
  title: string;
  overview: string;
  poster_path: string | null;
  release_date: string;
  vote_average: number;
  genre_ids: number[];
};

export type TmdbMovieResponse = {
  page: number;
  results: TmdbMovie[];
  total_pages: number;
  total_results: number;
};

export type TmdbMovieDetails = {
  id: number;
  title: string;
  original_title: string;
  tagline: string;
  overview: string;
  release_date: string;
  runtime: number | null;
  poster_path: string | null;
  backdrop_path: string | null;
  vote_average: number;
  vote_count: number;
  budget: number;
  revenue: number;
  genres: Array<{ id: number; name: string }>;
  spoken_languages: Array<{
    english_name: string;
    iso_639_1: string;
    name: string;
  }>;
  credits: {
    cast: Array<{
      id: number;
      name: string;
      character: string;
      profile_path: string | null;
      order: number;
    }>;
    crew: Array<{
      id: number;
      name: string;
      department: string;
      job: string;
    }>;
  };
  videos: {
    results: Array<{
      id: string;
      key: string;
      name: string;
      site: string;
      type: string;
      official: boolean;
      published_at: string;
    }>;
  };
  similar: TmdbMovieResponse;
};

const allowedGenreIds = new Set(movieGenres.map(({ id }) => String(id)));
const allowedSortValues = new Set(movieSortOptions.map(({ value }) => value));

type TmdbErrorBody = { status_message?: string; status_code?: number };

function wait(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function tmdb<T>(
  path: string,
  params: Record<string, string> = {},
): Promise<T> {
  const apiKey = process.env.TMDB_API_KEY;
  if (!apiKey) {
    throw new Error("TMDB_API_KEY is not configured");
  }

  const cleanPath = path.replace(/^\/+/, "");
  const url = new URL(`${BASE}/${cleanPath}`);
  url.searchParams.set("api_key", apiKey);

  for (const [key, value] of Object.entries(params)) {
    if (value !== "") url.searchParams.set(key, value);
  }

  // Never log the URL: it contains the API key.
  let lastError: unknown;
  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt += 1) {
    try {
      const response = await fetch(url, {
        headers: { accept: "application/json" },
        signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
      });

      if (!response.ok) {
        const body = (await response.json().catch(() => ({}))) as TmdbErrorBody;
        const message = body.status_message ?? response.statusText ?? "Unknown API error";
        const error = new Error(`TMDB ${response.status} (API code ${body.status_code ?? "unknown"}): ${message}`);
        console.error("TMDB request failed", {
          endpoint: cleanPath,
          status: response.status,
          apiCode: body.status_code,
          apiMessage: message,
          attempt
        });
        if ((response.status === 429 || response.status >= 500) && attempt < MAX_ATTEMPTS) {
          await wait(400 * attempt);
          continue;
        }
        throw error;
      }

      return (await response.json()) as T;
    } catch (error) {
      if (error instanceof Error && error.message.startsWith("TMDB ")) throw error;
      lastError = error;
      const timedOut = error instanceof DOMException && error.name === "TimeoutError";
      const message = error instanceof Error ? error.message : String(error);
      console.error("TMDB network/response error", {
        endpoint: cleanPath,
        kind: timedOut ? "timeout" : "network or invalid JSON",
        message,
        attempt,
      });
      if (attempt < MAX_ATTEMPTS) {
        await wait(400 * attempt);
        continue;
      }
    }
  }

  throw new Error(
    `TMDB request to ${cleanPath} failed after ${MAX_ATTEMPTS} attempts: ${lastError instanceof Error ? lastError.message : String(lastError)}`,
  );
}

export async function getMovieDetails(movieId: string): Promise<TmdbMovieDetails> {
  "use cache";
  cacheLife("hours");

  if (!/^\d+$/.test(movieId) || !Number.isSafeInteger(Number(movieId)) || Number(movieId) < 1) {
    throw new Error("Invalid TMDB movie ID");
  }

  return tmdb<TmdbMovieDetails>(`movie/${movieId}`, {
    append_to_response: "credits,videos,similar",
  });
}

export function singleValue(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

function validPage(value: string | string[] | undefined) {
  const rawPage = singleValue(value);
  if (!rawPage || !/^\d+$/.test(rawPage)) return "1";

  const page = Number(rawPage);
  return Number.isSafeInteger(page) && page >= 1 && page <= 500
    ? String(page)
    : "1";
}

export async function parseURL(
  searchParams: MovieSearchParams,
): Promise<TmdbMovieResponse> {
  const page = validPage(searchParams.page);
  const query = singleValue(searchParams.q)?.trim();

  if (query) {
    return tmdb<TmdbMovieResponse>("search/movie", { query, page });
  }

  const discoverParams: Record<string, string> = {
    page,
    sort_by: "popularity.desc",
  };

  const genre = singleValue(searchParams.genre)?.trim();
  if (genre && allowedGenreIds.has(genre)) {
    discoverParams.with_genres = genre;
  }

  const sort = singleValue(searchParams.sort)?.trim();
  if (sort && allowedSortValues.has(sort)) {
    discoverParams.sort_by = sort;
  }

  return tmdb<TmdbMovieResponse>("discover/movie", discoverParams);
}
