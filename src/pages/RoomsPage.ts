import { Page, expect } from '@playwright/test';
import BasePage from './BasePage';
import Selectors from '../utils/selectors';

/**
 * Page object representing the rooms section of the home page.  Provides
 * helpers for selecting a room card by its displayed name and initiating
 * the reservation flow.
 */
export default class RoomsPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  /**
   * Choose a room by name and click its "Book now" button.  Waits for
   * navigation to the reservation page.
   */
  async selectRoomByName(name: string): Promise<void> {
    const card = Selectors.roomCard(this.page, name);
    const bookButton = card.getByRole('link', { name: /book now/i });
    await this.safeClick(bookButton);
    // Wait for the reservation page to load by checking the URL contains
    // `/reservation/` and the header reflects the selected room name.
    await this.page.waitForURL(Selectors.urlPatterns.reservation);
    await expect(Selectors.pageHeadings.roomDetail(this.page, name)).toBeVisible();
  }
}