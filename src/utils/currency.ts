/**
 * Currency formatting utility functions
 */

export function formatCurrency(
  amount: number,
  currency = 'USD',
  compact = false
): string {
  if (amount === undefined || amount === null || isNaN(amount)) return '$0.00';

  if (compact) {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency,
      notation: 'compact',
      maximumFractionDigits: 2,
    }).format(amount);
  }

  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}
