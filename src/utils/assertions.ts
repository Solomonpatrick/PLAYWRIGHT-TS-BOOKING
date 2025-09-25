import { expect, Page } from '@playwright/test';
import { parsePrice } from './price';

/**
 * Assert that the price summary displayed on the reservation page matches the
 * expected calculation for nights × price per night.  The summary line is
 * expected to be of the form "£<pricePerNight> x <nights> nights" followed
 * by the calculated total.  Only the first line of the summary is checked;
 * additional cleaning/service fees are ignored.
 */
export async function expectPriceSummaryMatches(
  page: Page,
  nights: number,
  pricePerNight: number,
): Promise<void> {
  const summaryLocator = page.locator('text=/£.*x.*nights/i');
  await expect(summaryLocator).toBeVisible();
  const text = (await summaryLocator.first().textContent()) ?? '';
  const match = text.match(/£([\d,.]+)\s*x\s*(\d+)\s*nights/);
  expect(match, `Failed to parse price summary line: ${text}`).not.toBeNull();
  if (match) {
    const parsedPrice = parsePrice(match[1]);
    const parsedNights = parseInt(match[2], 10);
    expect(parsedNights).toBe(nights);
    expect(parsedPrice).toBe(pricePerNight);
  }
}