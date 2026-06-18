import { IMAGE_BASE_URL } from "../api/tmdb";
import type { Movie } from "../types/movie";
import { Link } from "react-router-dom";

interface MovieModalProps {
  movie: Movie | null;
  onClose: () => void;
}

function MovieModal({ movie, onClose }: MovieModalProps) {
  if (!movie) return null;

  const posterUrl = movie.poster_path
    ? `${IMAGE_BASE_URL}${movie.poster_path}`
    : "https://via.placeholder.com/500x750?text=No+Image";

  const handleImdbSearch = () => {
    window.open(
      `https://www.imdb.com/find?q=${encodeURIComponent(movie.title)}`,
      "_blank"
    );
  };

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl max-w-md w-full overflow-hidden relative max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-3 right-3 bg-white/80 rounded-full w-8 h-8 flex items-center justify-center z-10"
        >
          ✕
        </button>
        <img src={posterUrl} alt={movie.title} className="w-full h-64 object-cover" />

        <div className="p-5">
          <h2 className="text-lg font-bold">{movie.title}</h2>
          {movie.original_title !== movie.title && (
            <p className="text-sm text-gray-500 mb-2">{movie.original_title}</p>
          )}

          <p className="font-semibold text-blue-600 mb-3">
            ⭐ {movie.vote_average?.toFixed(1)} ({movie.vote_count} 평가)
          </p>

          <div className="mb-3">
            <p className="text-sm font-semibold">개봉일</p>
            <p className="text-sm text-gray-700">{movie.release_date}</p>
          </div>

          <div className="mb-4">
            <p className="text-sm font-semibold mb-1">인기도</p>
            <div className="w-full bg-gray-200 rounded-full h-1.5">
              <div
                className="bg-blue-500 h-1.5 rounded-full"
                style={{ width: `${Math.min(movie.popularity, 100)}%` }}
              />
            </div>
          </div>

          <div className="mb-4">
            <p className="text-sm font-semibold mb-1">줄거리</p>
            <p className="text-sm text-gray-700 leading-relaxed">
              {movie.overview || "줄거리 정보가 없습니다."}
            </p>
          </div>

          <div className="space-y-2">
            <Link
              to={`/movies/${movie.id}`}
              className="block w-full text-center bg-slate-100 text-slate-700 py-2 rounded-lg font-semibold hover:bg-slate-200"
            >
              상세페이지로 이동
            </Link>
            <div className="flex gap-2">
              <button
                onClick={handleImdbSearch}
                className="flex-1 bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700"
              >
                IMDb에서 검색
              </button>
              <button
                onClick={onClose}
                className="flex-1 border border-gray-300 py-2 rounded-lg font-semibold hover:bg-gray-50"
              >
                닫기
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MovieModal;