import { NetworkError, ApiError } from '../errors/custom.errors';
import { SERVER_CONFIG } from '../config/server.config';
import { serverLogger } from '../logger/server.logger';

export interface HttpRequestOptions {
  headers?: Record<string, string>;
  timeoutMs?: number;
  retries?: number;
  params?: Record<string, string | number | boolean>;
}

export class HttpClient {
  private defaultTimeout: number;
  private maxRetries: number;

  constructor(timeoutMs = SERVER_CONFIG.http.timeoutMs, retries = SERVER_CONFIG.http.retryCount) {
    this.defaultTimeout = timeoutMs;
    this.maxRetries = retries;
  }

  private buildUrl(url: string, params?: Record<string, string | number | boolean>): string {
    if (!params) return url;
    const searchParams = new URLSearchParams();
    Object.entries(params).forEach(([key, val]) => {
      if (val !== undefined && val !== null) {
        searchParams.append(key, String(val));
      }
    });
    const queryString = searchParams.toString();
    return queryString ? `${url}${url.includes('?') ? '&' : '?'}${queryString}` : url;
  }

  async get<T>(url: string, options: HttpRequestOptions = {}): Promise<T> {
    return this.request<T>('GET', url, undefined, options);
  }

  async post<T>(url: string, body?: unknown, options: HttpRequestOptions = {}): Promise<T> {
    return this.request<T>('POST', url, body, options);
  }

  private async request<T>(
    method: 'GET' | 'POST',
    url: string,
    body?: unknown,
    options: HttpRequestOptions = {}
  ): Promise<T> {
    const fullUrl = this.buildUrl(url, options.params);
    const timeout = options.timeoutMs || this.defaultTimeout;
    const retries = options.retries ?? this.maxRetries;

    let attempt = 0;
    while (attempt <= retries) {
      try {
        attempt++;
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), timeout);

        const headers = {
          'Content-Type': 'application/json',
          ...options.headers,
        };

        serverLogger.debug(`[HttpClient] ${method} request to ${fullUrl} (Attempt ${attempt})`);

        const response = await fetch(fullUrl, {
          method,
          headers,
          body: body ? JSON.stringify(body) : undefined,
          signal: controller.signal,
        });

        clearTimeout(timer);

        if (!response.ok) {
          const errorBody = await response.text();
          throw new ApiError(`HTTP ${response.status}: ${errorBody || response.statusText}`, response.status);
        }

        return (await response.json()) as T;
      } catch (error: unknown) {
        if (attempt > retries) {
          if (error instanceof ApiError) throw error;
          const msg = error instanceof Error ? error.message : 'Network failure';
          throw new NetworkError(`Failed after ${retries} attempts: ${msg}`);
        }
        await new Promise((res) => setTimeout(res, SERVER_CONFIG.http.retryDelayMs * attempt));
      }
    }
    throw new NetworkError('Request execution failed unexpectedly');
  }
}

export const httpClient = new HttpClient();
