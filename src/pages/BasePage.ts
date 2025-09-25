import { expect, Locator, Page } from '@playwright/test';


export default abstract class BasePage {
  constructor(protected readonly page: Page) {}


  async navigate(path: string, query?: Record<string, string | number>): Promise<void> {
    // Use page.goto with relative path - Playwright will use the configured baseURL automatically
    let fullPath = path;
    if (query) {
      const url = new URL(path, 'https://example.com'); // Temporary base for URL construction
      Object.entries(query).forEach(([key, value]) => {
        url.searchParams.set(key, String(value));
      });
      fullPath = url.pathname + url.search;
    }
    await this.page.goto(fullPath, { waitUntil: 'networkidle' });
  }

  /**
   * Perform a click on the provided locator once it becomes visible and
   * enabled.  Adds a small timeout for robustness.
   */
  async safeClick(locator: Locator): Promise<void> {
    await expect(locator).toBeVisible();
    await expect(locator).toBeEnabled();
    await locator.click();
  }

  /**
   * Fill an input element after clearing existing content.  Waits for the
   * element to be editable before typing.
   */
  async safeType(locator: Locator, text: string): Promise<void> {
    await expect(locator).toBeVisible();
    await locator.fill('');
    await locator.type(text);
  }

  /**
   * Wait for network idle.  Useful after actions that trigger navigation
   * such as form submissions.
   */
  async waitForNetworkIdle(): Promise<void> {
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Assert that the given locator is visible.
   */
  async expectVisible(locator: Locator): Promise<void> {
    await expect(locator).toBeVisible();
  }

  /**
   * Assert that the given locator is hidden or detached.
   */
  async expectHidden(locator: Locator): Promise<void> {
    await expect(locator).toBeHidden();
  }
}