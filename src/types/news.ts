/**
 * Market & Company news article structure
 */
export interface NewsArticle {
  id: string;
  title: string;
  source: string;
  url: string;
  publishedAt: string;
  summary: string;
  sentimentScore: number; // e.g. -1.0 (very negative) to 1.0 (very positive)
  relatedTickers: string[];
}
