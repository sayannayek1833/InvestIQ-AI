import { cacheService as memoryCache } from '../cache/cacheService';

const FIFTEEN_MINUTES_MS = 15 * 60 * 1000;

export class CacheService {
  async get<T>(key: string): Promise<T | null> {
    return memoryCache.get<T>(key);
  }

  async set<T>(key: string, value: T, ttlMs = FIFTEEN_MINUTES_MS): Promise<void> {
    await memoryCache.set(key, value, ttlMs);
  }

  async delete(key: string): Promise<void> {
    await memoryCache.invalidate(key);
  }

  async refresh<T>(key: string, fetcher: () => Promise<T>, ttlMs = FIFTEEN_MINUTES_MS): Promise<T> {
    await memoryCache.invalidate(key);
    const fresh = await fetcher();
    await memoryCache.set(key, fresh, ttlMs);
    return fresh;
  }
}

export const cacheService = new CacheService();
