import { expect, Page } from '@playwright/test';
import BasePage from './BasePage';
import Selectors from '../utils/selectors';

/**
 * Page object for the home page.  Contains interactions with the hero
 * section and navigation to the rooms list.
 */
export default class HomePage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  /**
   * Navigate to the application root.  Uses the configured baseURL.
   */
  async goto(): Promise<void> {
    await this.page.goto('/', { waitUntil: 'networkidle' });
  }

  
  async clickHeroBookNow(): Promise<void> {
    const heroButton = Selectors.buttons.bookNow(this.page).first();
    await this.safeClick(heroButton);
    // Wait for the rooms section header to become visible as a cue that the
    // scroll has completed.  This reduces flakiness when asserting later.
    await expect(Selectors.pageHeadings.ourRooms(this.page)).toBeVisible();
  }
}