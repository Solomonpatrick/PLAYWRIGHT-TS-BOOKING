import { Page, expect } from '@playwright/test';
import HomePage from '../pages/HomePage';
import RoomsPage from '../pages/RoomsPage';
import ReservationPage from '../pages/ReservationPage';
import ConfirmationPage from '../pages/ConfirmationPage';
import { TestData } from '../fixtures/testConfig';
import { buildValidGuestDetails, buildInvalidGuestDetails } from '../fixtures/testData';
import { expectPriceSummaryMatches } from '../utils/assertions';
import Selectors from '../utils/selectors';

/**
 * High-level business step definitions for booking flow tests.
 * These encapsulate common test workflows and remove business logic from test files.
 * Each method represents a meaningful business action or verification.
 */
export class BookingSteps {
  constructor(
    private readonly page: Page,
    private readonly config: TestData
  ) {}

  /**
   * Navigate to the rooms section from the homepage
   */
  async navigateToRoomsSection(): Promise<void> {
    const home = new HomePage(this.page);
    await home.goto();
    await home.clickHeroBookNow();
  }

  /**
   * Verify that the rooms section is displayed correctly
   */
  async verifyRoomsSectionDisplayed(): Promise<void> {
    await expect(Selectors.pageHeadings.ourRooms(this.page)).toBeVisible();
  }

  /**
   * Select a room and navigate to its reservation page
   */
  async selectTargetRoom(): Promise<string> {
    const rooms = new RoomsPage(this.page);
    const roomType = this.config.rooms.targetRoomType;
    await rooms.selectRoomByName(roomType);
    return roomType;
  }

  /**
   * Verify successful navigation to room reservation page
   */
  async verifyReservationPageLoaded(expectedRoomType: string): Promise<void> {
    // Check URL pattern
    await expect(this.page).toHaveURL(this.config.ui.expectedUrls.reservation);
    
    // Check room heading is displayed
    await expect(
      Selectors.pageHeadings.roomDetail(this.page, expectedRoomType)
    ).toBeVisible();
    
    // Verify calendar is present
    await expect(Selectors.calendar.monthLabel(this.page)).toBeVisible();
  }

  /**
   * Complete date selection and verify pricing
   */
  async selectDatesAndVerifyPricing(checkIn: Date, checkOut: Date, nights: number): Promise<void> {
    const reservation = new ReservationPage(this.page);
    
    // Select date range
    await reservation.calendar.selectRange(checkIn, checkOut);
    
    // Get and verify pricing
    const pricePerNight = await reservation.getPricePerNight();
    await expectPriceSummaryMatches(this.page, nights, pricePerNight);
  }

  /**
   * Initiate booking process (first Reserve Now click to reveal form)
   */
  async initiateBookingProcess(): Promise<ReservationPage> {
    const reservation = new ReservationPage(this.page);
    await reservation.clickReserveNow();
    await reservation.waitForBookingForm();
    return reservation;
  }

  /**
   * Test form validation by submitting empty form
   */
  async testFormValidation(reservation: ReservationPage): Promise<void> {
    // Submit empty form to trigger validation
    await reservation.clickReserveNow();
    
    // Verify validation messages appear
    const messages = await reservation.getValidationMessages();
    expect(messages.length).toBeGreaterThan(this.config.validation.expectedMinimumValidationCount);
    
    // Verify expected validation messages are present
    expect(messages).toEqual(
      expect.arrayContaining(this.config.validation.requiredFieldMessages)
    );
  }

  /**
   * Complete booking with valid guest details
   */
  async completeBookingWithValidDetails(reservation: ReservationPage): Promise<void> {
    const validGuestDetails = buildValidGuestDetails();
    await reservation.fillGuestDetails(validGuestDetails);
    await reservation.clickReserveNow();
  }

  /**
   * Wait for booking completion (either navigation or confirmation heading)
   */
  async waitForBookingCompletion(): Promise<void> {
    await Promise.race([
      this.page.waitForURL((url) => !url.pathname.includes('/reservation')),
      Selectors.pageHeadings.bookingConfirmation(this.page).waitFor({ 
        timeout: this.config.timeouts.bookingSubmission 
      }),
    ]);
  }

  /**
   * Verify booking confirmation and extract booking details
   */
  async verifyBookingConfirmation(expectedCheckIn: Date, expectedCheckOut: Date): Promise<void> {
    const confirmation = new ConfirmationPage(this.page);
    
    // Verify confirmation is displayed
    await confirmation.assertBookingConfirmed();
    
    // Extract and verify booking dates
    const { checkIn: actualCheckIn, checkOut: actualCheckOut } = 
      await confirmation.getBookedDates();
    
    // Convert dates to expected format and verify
    const expectedCheckInStr = expectedCheckIn.toLocaleDateString('en-GB');
    const expectedCheckOutStr = expectedCheckOut.toLocaleDateString('en-GB');
    
    expect(actualCheckIn).toContain(expectedCheckInStr);
    expect(actualCheckOut).toContain(expectedCheckOutStr);
  }

  /**
   * Complete full booking flow from start to confirmation
   */
  async completeFullBookingFlow(checkIn: Date, checkOut: Date, nights: number): Promise<void> {
    await this.navigateToRoomsSection();
    const roomType = await this.selectTargetRoom();
    await this.verifyReservationPageLoaded(roomType);
    await this.selectDatesAndVerifyPricing(checkIn, checkOut, nights);
    
    const reservation = await this.initiateBookingProcess();
    await this.completeBookingWithValidDetails(reservation);
    await this.waitForBookingCompletion();
    await this.verifyBookingConfirmation(checkIn, checkOut);
  }
}