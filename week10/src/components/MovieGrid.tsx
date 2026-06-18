// src/components/MovieGrid.tsx
import { memo } from "react";
import MovieCard from "./MovieCard";
import type { Movie } from "../types/movie";

type MovieGridProps = {
  movies: Movie[];
  onSelectMovie: (movie: Movie) => void;
};

const MovieGrid = ({ movies, onSelectMovie }: MovieGridProps) => {
  return (
    <section className="mx-auto grid w-[92%] max-w-6xl grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} onClick={onSelectMovie} />
      ))}
    </section>
  );
};

export default memo(MovieGrid);