// src/pages/HomePage.tsx
import { useCallback, useMemo, useState } from "react";
import { searchMovies } from "../api/movie";
import MovieGrid from "../components/MovieGrid";
import MovieModal from "../components/MovieModal";
import SearchForm from "../components/SearchForm";
import type { LanguageType, Movie } from "../types/movie";

const HomePage = () => {
  const [query, setQuery] = useState("");
  const [includeAdult, setIncludeAdult] = useState(false);
  const [language, setLanguage] = useState<LanguageType>("ko-KR");
  const [movies, setMovies] = useState<Movie[]>([]);
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSearch = useCallback(async () => {
    if (!query.trim()) {
      alert("영화 제목을 입력해주세요.");
      return;
    }

    try {
      setIsLoading(true);

      const data = await searchMovies({
        query,
        includeAdult,
        language,
      });

      setMovies(data.results);
    } catch (error) {
      console.error(error);
      alert("영화 검색에 실패했습니다.");
    } finally {
      setIsLoading(false);
    }
  }, [query, includeAdult, language]);

  const handleSelectMovie = useCallback((movie: Movie) => {
    setSelectedMovie(movie);
  }, []);

  const handleCloseModal = useCallback(() => {
    setSelectedMovie(null);
  }, []);

  const sortedMovies = useMemo(() => {
    return [...movies].sort((a, b) => b.vote_average - a.vote_average);
  }, [movies]);

  return (
    <main className="min-h-screen bg-slate-50 pb-16">
      <SearchForm
        query={query}
        includeAdult={includeAdult}
        language={language}
        onQueryChange={setQuery}
        onIncludeAdultChange={setIncludeAdult}
        onLanguageChange={setLanguage}
        onSubmit={handleSearch}
      />

      {isLoading && (
        <p className="text-center text-xl font-bold text-blue-500">
          검색 중...
        </p>
      )}

      {!isLoading && sortedMovies.length > 0 && (
        <MovieGrid movies={sortedMovies} onSelectMovie={handleSelectMovie} />
      )}

      {!isLoading && movies.length === 0 && (
        <p className="text-center text-gray-500">
          검색 결과가 없습니다.
        </p>
      )}

      {selectedMovie && (
        <MovieModal movie={selectedMovie} onClose={handleCloseModal} />
      )}
    </main>
  );
};

export default HomePage;