// src/api/movie.ts
import type { LanguageType, MovieSearchResponse } from "../types/movie";

const BASE_URL = "https://api.themoviedb.org/3";

type SearchMoviesParams = {
  query: string;
  includeAdult: boolean;
  language: LanguageType;
};

export const searchMovies = async ({
  query,
  includeAdult,
  language,
}: SearchMoviesParams): Promise<MovieSearchResponse> => {
  const response = await fetch(
    `${BASE_URL}/search/movie?query=${encodeURIComponent(
      query
    )}&include_adult=${includeAdult}&language=${language}&page=1`,
    {
      headers: {
        accept: "application/json",
        Authorization: `Bearer ${import.meta.env.VITE_TMDB_ACCESS_TOKEN}`,
      },
    }
  );

  if (!response.ok) {
    throw new Error("영화 검색에 실패했습니다.");
  }

  return response.json();
};