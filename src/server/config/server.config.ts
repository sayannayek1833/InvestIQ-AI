import { serverEnv } from './env.config';

export const SERVER_CONFIG = {
  appName: 'InvestIQ AI',
  version: '1.0.0-phase3',
  baseUrl: serverEnv.NEXT_PUBLIC_APP_URL,
  http: {
    timeoutMs: 15000,
    retryCount: 3,
    retryDelayMs: 1000,
  },
  rateLimit: {
    maxRequestsPerMinute: 60,
    windowMs: 60 * 1000,
  },
  cache: {
    defaultTtlMs: 5 * 60 * 1000, // 5 minutes default memory cache
  },
  externalApiUrls: {
    finnhub: 'https://finnhub.io/api/v1',
    alphaVantage: 'https://www.alphavantage.co/query',
    newsApi: 'https://newsapi.org/v2',
  },
} as const;
