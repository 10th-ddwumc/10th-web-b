import { useState, useCallback } from "react";
import SearchBar from "../components/SearchBar";
import MovieList from "../components/MovieList";
import MovieModal from "../components/MovieModal";
import { useMovies } from "../hooks/useMovies";
import type { Movie } from "../types/movie";

function HomePage() {
  const { movies, loading, error, search } = useMovies();
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);

  const handleSelectMovie = useCallback((movie: Movie) => {
    setSelectedMovie(movie);
  }, []);

  const handleCloseModal = useCallback(() => {
    setSelectedMovie(null);
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <SearchBar onSearch={search} />

      {loading && <p className="text-center mt-6">로딩 중...</p>}
      {error && <p className="text-center mt-6 text-red-500">{error}</p>}

      <MovieList movies={movies} onSelectMovie={handleSelectMovie} />

      <MovieModal movie={selectedMovie} onClose={handleCloseModal} />
    </div>
  );
}

export default HomePage;