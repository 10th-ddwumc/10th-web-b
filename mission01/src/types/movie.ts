export interface Movie {
  id: number;
  title: string;
  original_title: string;
  poster_path: string | null;
  overview: string;
  release_date: string;
  vote_average: number;
  vote_count: number;
  popularity: number;
}

export interface SearchParams {
  query: string;
  language: string;
  includeAdult: boolean;
}
