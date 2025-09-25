import { Locator, Page } from '@playwright/test';

/**
 * Centralised helper for retrieving frequently used locators.  If the DOM
 * structure changes these helpers can be updated in one place without
 * rewriting every test.  Where possible we prefer accessible role selectors
 * (getByRole, getByLabel, etc.) but fall back to more specific CSS when
 * required.  See individual methods for details.
 */
export default class Selectors {
  /**
   * Locate a room card by its visible name.  Each card contains a heading
   * element whose text matches the room name.  Once located the consumer
   * can find nested buttons, prices, etc.
   */
  static roomCard(page: Page, roomName: string): Locator {
    // Use Playwright's hasText filter to find the card containing the heading.
    // Be more specific by looking for the exact heading and then finding its closest container
    return page.getByRole('heading', { name: roomName }).locator('..').locator('..');
  }

  /**
   * Common page headings used across the application
   */
  static pageHeadings = {
    /**
     * The main "Our Rooms" section heading on the homepage
     */
    ourRooms: (page: Page): Locator => page.getByRole('heading', { name: /our rooms/i }),
    
    /**
     * Room detail page heading (usually the room type name)
     */
    roomDetail: (page: Page, roomType: string): Locator => 
      page.getByRole('heading', { name: new RegExp(roomType, 'i') }),
    
    /**
     * Booking confirmation heading
     */
    bookingConfirmation: (page: Page): Locator => 
      page.getByRole('heading', { name: /booking/i }),
  };

  /**
   * Calendar and date-related selectors
   */
  static calendar = {
    /**
     * Month label in the calendar (e.g., "October 2024")
     */
    monthLabel: (page: Page): Locator => page.getByText(/\w+ \d{4}/).first(),
  };

  /**
   * Form field selectors for guest details
   */
  static guestForm = {
    firstname: (page: Page): Locator => page.getByPlaceholder(/firstname/i),
    lastname: (page: Page): Locator => page.getByPlaceholder(/lastname/i),
    email: (page: Page): Locator => page.getByPlaceholder(/email/i),
    phone: (page: Page): Locator => page.getByPlaceholder(/phone/i),
  };

  /**
   * Button selectors
   */
  static buttons = {
    /**
     * Reserve Now button (context-sensitive - appears in different places)
     */
    reserveNow: (page: Page): Locator => 
      page.getByRole('button', { name: /reserve now/i }),
    
    /**
     * Book Now links/buttons on room cards and hero sections
     */
    bookNow: (page: Page): Locator => 
      page.getByRole('link', { name: /book now/i }),
  };

  /**
   * Validation and error message selectors
   */
  static validation = {
    /**
     * Individual validation messages using text patterns
     */
    messages: (page: Page): Locator => 
      page.getByText(/should not be blank|must not be empty|size must be between/i),
    
    /**
     * Alert containers that hold validation messages
     */
    alertContainers: (page: Page): Locator => 
      page.locator('[role="alert"], .alert, .alert-danger'),
  };

  /**
   * URL pattern matchers for navigation assertions
   */
  static urlPatterns = {
    reservation: /\/reservation\//,
    home: /\/(#.*)?$/,
  };
}