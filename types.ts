
export interface Movie {
  id: number;
  title: string;
  overview: string;
  poster_path: string;
  backdrop_path: string;
  release_date: string;
  vote_average: number;
  media_type?: string;
}

export interface User {
  id: string;
  email: string;
  name: string;
}

export interface WatchlistItem extends Movie {
  savedAt: number;
}

export type ViewState = 'home' | 'trending' | 'upcoming' | 'latest' | 'search' | 'watchlist' | 'ai-recommend';

export interface TMDBResponse {
  results: Movie[];
  total_pages: number;
  total_results: number;
}
