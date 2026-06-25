export interface ShowDetails {
  id: number;
  name: string;
  summary: string;
  image?: {
    medium?: string;
    original?: string;
  };
}

export interface SearchResult {
  score: number;
  show: ShowDetails;
}

export interface FilmState {
  items: ShowDetails[];
  isLoading: boolean;
  error: string | null;
  currentShow: ShowDetails | null;
}
