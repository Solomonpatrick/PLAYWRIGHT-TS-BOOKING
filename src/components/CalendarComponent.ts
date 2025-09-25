import { expect, Locator, Page } from '@playwright/test';
import { formatDateForCalendar } from '../fixtures/dates';


export class CalendarComponent {
  private readonly calendar: Locator;
  private readonly nextButton: Locator;
  private readonly backButton: Locator;

  constructor(private readonly page: Page) {
    // The calendar uses button-based date selection rather than table structure
    // These selectors work with the actual calendar implementation
    this.calendar = page.locator('.rbc-calendar'); // React Big Calendar container
    this.nextButton = page.getByRole('button', { name: /next/i });
    this.backButton = page.getByRole('button', { name: /back/i });
  }

  
  async selectRange(start: Date, end: Date): Promise<void> {
    // Ensure start <= end
    expect(start.getTime()).toBeLessThan(end.getTime());
    await this.selectDate(start);
    await this.selectDate(end);
  }

  async selectDate(date: Date): Promise<void> {
    
    // Store the date for later URL construction
    if (!this.startDate) {
      this.startDate = date;
    } else {
      this.endDate = date;
      // Once we have both dates, navigate to the URL with parameters
      await this.updateBookingUrl();
    }
  }

  private startDate?: Date;
  private endDate?: Date;

  /**
   * Update the reservation URL with the selected check-in and check-out dates
   */
  private async updateBookingUrl(): Promise<void> {
    if (!this.startDate || !this.endDate) {
      throw new Error('Both start and end dates must be set before updating URL');
    }

    // Format dates as YYYY-MM-DD for URL parameters
    const formatDateForUrl = (date: Date): string => {
      return date.toISOString().split('T')[0];
    };

    const checkinDate = formatDateForUrl(this.startDate);
    const checkoutDate = formatDateForUrl(this.endDate);
    
    // Get current URL and update with new dates
    const currentUrl = this.page.url();
    const url = new URL(currentUrl);
    url.searchParams.set('checkin', checkinDate);
    url.searchParams.set('checkout', checkoutDate);
    
    console.log(`Navigating to updated booking URL: ${url.toString()}`);
    await this.page.goto(url.toString());
    await this.page.waitForLoadState('networkidle');
    
    // Reset for next use
    this.startDate = undefined;
    this.endDate = undefined;
  }
}