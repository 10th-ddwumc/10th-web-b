// src/components/MovieModal.tsx
import { memo } from "react";
import type { Movie } from "../types/movie";
import { getImdbSearchUrl } from "../utils/imdb";

type MovieModalProps = {
  movie: Movie;
  onClose: () => void;
};

const IMAGE_BASE_URL = "https://image.tmdb.org/t/p";

const MovieModal = ({ movie, onClose }: MovieModalProps) => {
  const backdropUrl = movie.backdrop_path
    ? `${IMAGE_BASE_URL}/w1280${movie.backdrop_path}`
    : "";

  const posterUrl = movie.poster_path
    ? `${IMAGE_BASE_URL}/w500${movie.poster_path}`
    : "https://via.placeholder.com/500x750?text=No+Image";

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-6"
    >
      <section
        onClick={(event) => event.stopPropagation()}
        className="relative max-h-[90vh] w-full max-w-5xl overflow-y-auto rounded-md bg-white shadow-2xl"
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-5 top-5 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/70 text-2xl font-bold text-white"
        >
          ×
        </button>

        <div
          className="flex h-80 items-end bg-cover bg-center p-8 text-white"
          style={{
            backgroundImage: backdropUrl
              ? `linear-gradient(to top, rgba(0,0,0,0.85), rgba(0,0,0,0.15)), url(${backdropUrl})`
              : "linear-gradient(to top, #111827, #374151)",
          }}
        >
          <div>
            <h2 className="text-3xl font-extrabold">{movie.title}</h2>
            <p className="mt-2">{movie.original_title}</p>
          </div>
        </div>

        <div className="grid gap-8 p-8 md:grid-cols-[320px_1fr]">
          <img
            src={posterUrl}
            alt={movie.title}
            className="w-full rounded-md shadow-lg"
          />

          <div className="text-center">
            <p className="text-2xl font-bold text-blue-500">
              {movie.vote_average.toFixed(1)}
              <span className="ml-2 text-sm font-normal text-gray-500">
                ({movie.vote_count} 평가)
              </span>
            </p>

            <div className="mt-8">
              <h3 className="font-bold">개봉일</h3>
              <p className="mt-2">{movie.release_date || "정보 없음"}</p>
            </div>

            <div className="mt-8">
              <h3 className="font-bold">줄거리</h3>
              <p className="mt-3 leading-8 text-gray-700">
                {movie.overview || "줄거리 정보가 없습니다."}
              </p>
            </div>

            <div className="mt-8 flex justify-center gap-3">
              <a
                href={getImdbSearchUrl(movie.title)}
                target="_blank"
                rel="noreferrer"
                className="rounded-md bg-blue-500 px-5 py-3 font-bold text-white hover:bg-blue-600"
              >
                IMDb에서 검색
              </a>

              <button
                type="button"
                onClick={onClose}
                className="rounded-md border border-blue-500 px-5 py-3 font-bold text-blue-500"
              >
                닫기
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default memo(MovieModal);