/**
 * Parse a currency string into a number.  Removes common currency symbols
 * (e.g. £, $, €, etc.), commas and spaces.  Returns NaN if the value cannot
 * be parsed.
 *
 * Example: parsePrice('£1,234.56') -> 1234.56
 */
export function parsePrice(value: string): number {
  const cleaned = value.replace(/[^0-9.,-]/g, '').replace(/,/g, '');
  const num = parseFloat(cleaned);
  return Number.isNaN(num) ? NaN : num;
}

/**
 * Format a numeric value into a British Pound string.  Used when computing
 * expected totals in tests.  Always rounds to two decimal places.
 */
export function formatPriceGBP(value: number): string {
  return `£${value.toFixed(2)}`;
}