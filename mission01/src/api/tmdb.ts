import axios from "axios";
import type { Movie, SearchParams } from "../types/movie";

const BASE_URL = "https://api.themoviedb.org/3";
const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

export const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";

interface TMDBSearchResponse {
  results: Movie[];
}

export const searchMovies = async ({
  query,
  language,
  includeAdult,
}: SearchParams): Promise<Movie[]> => {
  const { data } = await axios.get<TMDBSearchResponse>(
    `${BASE_URL}/search/movie`,
    {
      params: {
        api_key: API_KEY,
        query,
        language,
        include_adult: includeAdult,
      },
    }
  );
  return data.results;
};
