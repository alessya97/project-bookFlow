export type ShelfListType = 'wishlist' | 'read';

export type ProcessingStatus = 'pending' | 'processed' | 'error';

export interface BookRecommendation {
  title: string;
  author: string;
  reason: string;
}

export interface Book {
  id: string;
  title: string;
  author: string;
  genre: string;
  genreCategory: string;
  publishedYear: number | null;
  aiSummary: string;
  userReview?: string;
  tags: string[];
  recommendations: BookRecommendation[];
  coverUrl?: string;
  coverTone?: string;
  shelf: ShelfListType;
  status: ProcessingStatus;
  isbn?: string;
  createdAt: string;
}

export interface AnalyzedBookDraft {
  title: string;
  author: string;
  genre: string;
  genreCategory: string;
  publishedYear: number;
  aiSummary: string;
  userReview?: string;
  tags: [string, string, string];
  /** Up to 3 recommendations (the webhook may return fewer). */
  recommendations: BookRecommendation[];
  coverUrl?: string;
  coverTone?: string;
  isbn?: string;
}
