import { expect, Page } from '@playwright/test';
import BasePage from './BasePage';
import { CalendarComponent } from '../components/CalendarComponent';
import { parsePrice } from '../utils/price';
import type { GuestDetails } from '../fixtures/testData';
import Selectors from '../utils/selectors';

/**
 * Page object for the reservation page.  Handles selecting dates, reading
 * price information and interacting with the booking form.
 */
export default class ReservationPage extends BasePage {
  readonly calendar: CalendarComponent;

  constructor(page: Page) {
    super(page);
    this.calendar = new CalendarComponent(page);
  }

  /**
   * Return the displayed room name from the page header.
   */
  async getRoomName(): Promise<string> {
    const heading = this.page.getByRole('heading').first();
    return (await heading.textContent())?.trim() || '';
  }

  /**
   * Read the price per night from the reservation page.  Extracts price
   * from the page content using text search.
   */
  async getPricePerNight(): Promise<number> {
    // Get the full page text and search for price patterns
    const pageText = await this.page.locator('body').textContent();
    
    if (!pageText) {
      throw new Error('Unable to get page text content');
    }
    
    // Look for "£XXX per night" pattern (with or without space)
    let match = pageText.match(/£([\d,.]+)\s*per\s*night/i);
    if (match) {
      return parsePrice(`£${match[1]}`);
    }
    
    // Look for "£XXX x N nights" pattern and extract base price
    match = pageText.match(/£([\d,.]+)\s*x\s*\d+\s*nights?/i);
    if (match) {
      return parsePrice(`£${match[1]}`);
    }
    
    // Fallback: look for any price amount (take the first substantial one)
    const prices = pageText.match(/£([\d,.]+)/g);
    if (prices && prices.length > 0) {
      // Filter out small amounts that might be fees, take the largest
      const amounts = prices.map(p => parsePrice(p)).filter(amount => amount >= 50);
      if (amounts.length > 0) {
        return Math.max(...amounts);
      }
    }
    
    throw new Error('Price per night not found');
  }

  /**
   * Click the blue "Reserve Now" button.  On first click this reveals the
   * guest details form.  On subsequent clicks it submits the form.
   */
  async clickReserveNow(): Promise<void> {
    const reserveBtn = Selectors.buttons.reserveNow(this.page).first();
    await this.safeClick(reserveBtn);
    await this.waitForNetworkIdle();
  }

  /**
   * Fill in the guest details form.  Fields that are not provided will be
   * skipped.  Assumes that `clickReserveNow()` has already been called
   * at least once so that the form is visible.
   */
  async fillGuestDetails(details: GuestDetails): Promise<void> {
    const { firstName, lastName, email, phone } = details;
    
    if (firstName !== undefined) await this.safeType(Selectors.guestForm.firstname(this.page), firstName);
    if (lastName !== undefined) await this.safeType(Selectors.guestForm.lastname(this.page), lastName);
    if (email !== undefined) await this.safeType(Selectors.guestForm.email(this.page), email);
    if (phone !== undefined) await this.safeType(Selectors.guestForm.phone(this.page), phone);
  }

  /**
   * Retrieve the visible validation messages from the form.  Returns an
   * array of strings.  If no validation container exists returns an empty
   * array.
   */
  async getValidationMessages(): Promise<string[]> {
    // Wait for validation messages to appear after form submission
    try {
      await this.page.waitForSelector('[role="alert"]:has-text("should not be blank"), [role="alert"]:has-text("must not be empty")', { timeout: 3000 });
    } catch (e) {
      // Continue if timeout - maybe no validation messages
    }
    
    // Look for individual validation text elements using centralized selector
    const validationElements = await Selectors.validation.messages(this.page).all();
    
    const messages: string[] = [];
    
    for (const element of validationElements) {
      const text = await element.textContent();
      if (text && text.trim()) {
        messages.push(text.trim());
      }
    }
    
    return messages;
  }

  /**
   * Wait until the guest form inputs are visible.  Typically invoked after
   * clicking the first "Reserve Now" button.
   */
  async waitForBookingForm(): Promise<void> {
    await expect(Selectors.guestForm.firstname(this.page)).toBeVisible();
    await expect(Selectors.guestForm.lastname(this.page)).toBeVisible();
    await expect(Selectors.guestForm.email(this.page)).toBeVisible();
    await expect(Selectors.guestForm.phone(this.page)).toBeVisible();
  }
}