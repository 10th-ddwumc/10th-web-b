import { useState, useCallback } from "react";
import { searchMovies } from "../api/tmdb";
import type { Movie, SearchParams } from "../types/movie";

export const useMovies = () => {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const search = useCallback(async ({ query, language, includeAdult }: SearchParams) => {
    if (!query.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const results = await searchMovies({ query, language, includeAdult });
      setMovies(results);
    } catch (err) {
      console.error(err);
      setError("영화를 불러오는 중 오류가 발생했습니다.");
    } finally {
      setLoading(false);
    }
  }, []);

  return { movies, loading, error, search };
};
