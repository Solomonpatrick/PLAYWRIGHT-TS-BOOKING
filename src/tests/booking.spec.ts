import { test } from '@playwright/test';
import env from '../config/env';
import { nextBookingWindow } from '../fixtures/dates';
import { getTestConfig } from '../fixtures/testConfig';
import { BookingSteps } from '../utils/bookingSteps';

// Get environment-specific test configuration
const testConfig = getTestConfig(process.env.TEST_ENV as 'dev' | 'staging' | 'prod');

// Determine the booking window based off our environment configuration.  We
// compute this once so all tests share the same dates.
const { checkIn, checkOut, nights } = nextBookingWindow(env);

test.describe('Room booking flow', () => {
  test('@booking @smoke navigate to rooms section', async ({ page }) => {
    const steps = new BookingSteps(page, testConfig);
    
    await steps.navigateToRoomsSection();
    await steps.verifyRoomsSectionDisplayed();
  });

  test('@booking select a room', async ({ page }) => {
    const steps = new BookingSteps(page, testConfig);
    
    await steps.navigateToRoomsSection();
    const roomType = await steps.selectTargetRoom();
    await steps.verifyReservationPageLoaded(roomType);
  });

  test('@booking select dates and verify price summary', async ({ page }) => {
    const steps = new BookingSteps(page, testConfig);
    
    await steps.navigateToRoomsSection();
    await steps.selectTargetRoom();
    await steps.selectDatesAndVerifyPricing(checkIn, checkOut, nights);
  });

  test('@booking reserve with validation and success', async ({ page }) => {
    const steps = new BookingSteps(page, testConfig);
    
    // Navigate to booking form
    await steps.navigateToRoomsSection();
    await steps.selectTargetRoom();
    await steps.selectDatesAndVerifyPricing(checkIn, checkOut, nights);
    
    // Test form validation
    const reservation = await steps.initiateBookingProcess();
    await steps.testFormValidation(reservation);
    
    // Complete booking with valid data
    await steps.completeBookingWithValidDetails(reservation);
    await steps.waitForBookingCompletion();
  });

  test('@booking booking confirmation shows correct dates', async ({ page }) => {
    const steps = new BookingSteps(page, testConfig);
    
    await steps.completeFullBookingFlow(checkIn, checkOut, nights);
  });
});