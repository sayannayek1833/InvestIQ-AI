/**
 * Centralized API service configurations
 */
export const API_CONFIG = {
  baseUrl: process.env.NEXT_PUBLIC_API_BASE_URL || '/api',
  timeoutMs: 30000,
  keys: {
    gemini: process.env.GEMINI_API_KEY || '',
    news: process.env.NEWS_API_KEY || '',
    finnhub: process.env.FINNHUB_API_KEY || '',
    alphaVantage: process.env.ALPHA_VANTAGE_API_KEY || '',
  },
  endpoints: {
    research: '/research',
    companies: '/companies',
    financials: '/financials',
    news: '/news',
  },
} as const;
