/**
 * Percentage formatting utility functions
 */

export function formatPercentage(
  value: number,
  includeSign = true,
  decimals = 2
): string {
  if (value === undefined || value === null || isNaN(value)) return '0.00%';

  const formatted = Math.abs(value).toFixed(decimals) + '%';
  if (value > 0) {
    return includeSign ? `+${formatted}` : formatted;
  } else if (value < 0) {
    return `-${formatted}`;
  }
  return formatted;
}
