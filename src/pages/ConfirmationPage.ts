import { expect, Page } from '@playwright/test';
import BasePage from './BasePage';


export default class ConfirmationPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  
  async assertBookingConfirmed(): Promise<void> {
    // Wait for the booking API call to complete and page to update
    await this.page.waitForLoadState('networkidle');
    
   
    const possibleHeadings = [
      /booking confirmed/i,
      /booking/i,
      /confirmed/i
    ];
    
    let headingFound = false;
    for (const pattern of possibleHeadings) {
      try {
        const heading = this.page.getByRole('heading', { name: pattern });
        await heading.waitFor({ timeout: 5000 });
        headingFound = true;
        break;
      } catch (e) {
        // Continue to next pattern
      }
    }
    
    if (!headingFound) {
      // If no heading found, check what headings are actually present for debugging
      const allHeadings = await this.page.locator('h1, h2, h3, h4, h5, h6').allTextContents();
      throw new Error(`Booking confirmation heading not found. Available headings: ${allHeadings.join(', ')}`);
    }
  }

 
  async getBookedDates(): Promise<{ checkIn: string; checkOut: string }> {
    // Try multiple strategies to find the labels.
    const checkInLabel = this.page.getByText(/check[-\s]?in/i).first();
    const checkOutLabel = this.page.getByText(/check[-\s]?out/i).first();
    const checkIn = await checkInLabel.evaluate((node) => {
      const next = node.nextElementSibling || node.parentElement?.nextElementSibling;
      return next ? (next.textContent || '').trim() : '';
    });
    const checkOut = await checkOutLabel.evaluate((node) => {
      const next = node.nextElementSibling || node.parentElement?.nextElementSibling;
      return next ? (next.textContent || '').trim() : '';
    });
    return { checkIn, checkOut };
  }
}