export interface Film {
  id: number;
  title: string;
  year: number;
  rating: number; // 0..5
  genres?: string[];
  description?: string;
}