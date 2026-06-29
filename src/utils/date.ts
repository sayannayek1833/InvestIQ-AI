/**
 * Date formatting utility functions
 */

export function formatDate(dateStringOrObject: string | Date, locale = 'en-US'): string {
  if (!dateStringOrObject) return '';
  const date = typeof dateStringOrObject === 'string' ? new Date(dateStringOrObject) : dateStringOrObject;
  return new Intl.DateTimeFormat(locale, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(date);
}

export function formatDateTime(dateStringOrObject: string | Date, locale = 'en-US'): string {
  if (!dateStringOrObject) return '';
  const date = typeof dateStringOrObject === 'string' ? new Date(dateStringOrObject) : dateStringOrObject;
  return new Intl.DateTimeFormat(locale, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
}
