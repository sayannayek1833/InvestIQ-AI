/**
 * Enterprise Service Layer Abstraction
 * Phase 1 Architecture Stub - Future financial and news API services will inherit from base service patterns.
 */

export interface ServiceResponse<T> {
  data: T | null;
  error: string | null;
  status: number;
}
