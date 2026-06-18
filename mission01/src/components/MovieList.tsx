import MovieCard from "./MovieCard";
import type { Movie } from "../types/movie";

interface MovieListProps {
  movies: Movie[];
  onSelectMovie: (movie: Movie) => void;
}

function MovieList({ movies, onSelectMovie }: MovieListProps) {
  if (movies.length === 0) return null;

  return (
    <div className="max-w-6xl mx-auto mt-6 grid grid-cols-2 md:grid-cols-4 gap-4 px-4">
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} onClick={onSelectMovie} />
      ))}
    </div>
  );
}

export default MovieList;
