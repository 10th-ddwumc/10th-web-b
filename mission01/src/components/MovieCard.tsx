import { memo } from "react";
import { IMAGE_BASE_URL } from "../api/tmdb";
import type { Movie } from "../types/movie";

interface MovieCardProps {
  movie: Movie;
  onClick: (movie: Movie) => void;
}

const MovieCard = memo(function MovieCard({ movie, onClick }: MovieCardProps) {
  const posterUrl = movie.poster_path
    ? `${IMAGE_BASE_URL}${movie.poster_path}`
    : "https://via.placeholder.com/300x450?text=No+Image";

  return (
    <div
      onClick={() => onClick(movie)}
      className="cursor-pointer bg-white rounded-lg shadow hover:shadow-lg transition overflow-hidden"
    >
      <div className="relative">
        <img src={posterUrl} alt={movie.title} className="w-full h-auto" />
        <span className="absolute top-2 right-2 bg-blue-600 text-white text-xs px-2 py-1 rounded">
          {movie.vote_average?.toFixed(1)}
        </span>
      </div>
      <div className="p-3">
        <h3 className="font-bold text-sm truncate">{movie.title}</h3>
        <p className="text-xs text-gray-500">{movie.release_date}</p>
        <p className="text-xs text-gray-600 mt-1 line-clamp-2">{movie.overview}</p>
      </div>
    </div>
  );
});

export default MovieCard;
