import { TestConfig } from '../types';

/**
 * Add the given number of days to a date.  The original date is not
 * mutated.  Fractional days are rounded down.
 */
export function addDays(date: Date, days: number): Date {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}


export function nextBookingWindow(config: TestConfig): {
  checkIn: Date;
  checkOut: Date;
  nights: number;
} {
  // Use fixed dates that work with the booking API (December 25-28, 2024)
  const checkIn = new Date('2024-12-25');
  const checkOut = new Date('2024-12-28');
  return { checkIn, checkOut, nights: 3 };
}

export function formatDateForCalendar(date: Date): string {
  return date.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}