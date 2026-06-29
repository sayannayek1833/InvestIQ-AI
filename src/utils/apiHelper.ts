/**
 * Standardized API Helper for fetching and error handling
 */

export interface ApiResponse<T> {
  data: T | null;
  error: string | null;
  success: boolean;
}

export async function handleApiResponse<T>(promise: Promise<Response>): Promise<ApiResponse<T>> {
  try {
    const response = await promise;
    if (!response.ok) {
      const errorText = await response.text();
      return {
        data: null,
        error: errorText || `HTTP error ${response.status}`,
        success: false,
      };
    }
    const data = (await response.json()) as T;
    return { data, error: null, success: true };
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'An unknown network error occurred';
    return { data: null, error: message, success: false };
  }
}
