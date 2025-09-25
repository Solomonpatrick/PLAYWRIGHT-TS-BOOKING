# Hotel Booking E2E Test Framework

End-to-end test automatio## Framework Architecture

```
src/
├── fixtures/
│   ├── testConfig.ts       # Test data and environment settings
│   ├── testData.ts         # Guest data builders
│   └── dates.ts            # Date utilities
├── utils/
│   ├── selectors.ts        # Centralized locators
│   ├── bookingSteps.ts     # Business logic abstraction
│   └── assertions.ts       # Custom assertions
├── pages/                  # Page objects
└── tests/
    └── booking.spec.ts     # Clean test scenarios
```

## Configuration

Environment-specific settings in `src/fixtures/testConfig.ts`:

```typescript
// Change target room type, timeouts, validation messages, etc.
export const testConfig: TestData = {
  rooms: { targetRoomType: 'Double' },
  timeouts: { bookingSubmission: 15000 },
  validation: { requiredFieldMessages: [...] }
}
```

## Known Issues

- **Booking API errors**: Demo site returns 500 errors for certain date ranges
- **Calendar limitations**: Uses URL parameters due to React calendar complexity  
- **Server instability**: Public demo site occasionally has downtime

Fix for API issues: Framework uses December 2024 dates which work reliably.l booking workflow using Playwright + TypeScript. Tests the complete user journey from room selection to booking confirmation.

## Quick Start

```bash
npm install
npx playwright install
npm test
```

**Requirements:** Node.js 20+ipt Booking Framework

This repository contains a complete end‑to‑end automation framework for the [automationintesting.online](https://automationintesting.online) demo site.  The framework is built with the Playwright Test Runner using TypeScript and implements the page object model (POM) along with a suite of tests covering the room booking flow.

## Prerequisites

- **Node.js**: Install the LTS version specified in `.nvmrc` (currently Node 20).  Use [nvm](https://github.com/nvm-sh/nvm) or your preferred version manager.
- **Browsers**: Playwright manages browser binaries automatically.  After installing dependencies run `npx playwright install` once to download them.

## Installation

Clone the repository and install dependencies:

```bash
git clone https://github.com/YOUR_GITHUB_USERNAME/playwright-ts-booking.git
cd playwright-ts-booking
nvm use
npm install
npx playwright install
```

## Test Execution

```bash
# Run all tests (Chrome, Firefox, Safari)
npm test

# Single browser
npm test -- --project=chromium

# Smoke tests only
npm test -- --grep @smoke

# Debug mode with UI
npm run test:ui

# View test report
npm run test:report
```

## Test Coverage

- ✅ Room navigation and selection (3/3 browsers)
- ✅ Date selection and pricing (3/3 browsers)  
- ✅ Form validation (3/3 browsers)
- ⚠️ Booking completion (API issues on demo site)

**Current Status:** 10/15 tests passing (67%)

## Development Guidelines

The framework follows modern best practices:

- **Page Object Model**: Each page encapsulates its own locators and behaviours.  Shared helpers live in `BasePage` and utilities live in `src/utils/`.
- **TypeScript Strict Mode**: Enabled via `tsconfig.json`.  Use descriptive types and avoid `any`.
- **DRY & KISS**: Duplicate logic is extracted into helpers and components.  Methods are small and named after the intent of the action.
- **Selectors**: Prefer `getByRole`, `getByLabel`, `getByPlaceholder` and other accessible queries.  Fallbacks are centralised in `utils/selectors.ts` with comments for maintenance.
- **Smart Waits**: The pages use Playwright’s auto‑waiting and explicit `expect` calls instead of arbitrary sleeps.  Network idle waits are encapsulated in `BasePage`.
- **Resilience**: The calendar component handles month rollover; price parsing is tolerant of currency formatting; validation messages are explicitly asserted.

## Continuous Integration

GitHub Actions is configured under `.github/workflows/ci.yml`.  The workflow runs on `ubuntu‑latest` using a matrix of browsers (`chromium`, `firefox`, `webkit`).  Node modules are cached to speed up subsequent runs.  After the tests complete it uploads the HTML report and all traces as artefacts.

To trigger the workflow from your own repository:

```bash
git init
git add .
git commit -m "feat: playwright ts framework for room booking flow"
git branch -M main
git remote add origin https://github.com/YOUR_GITHUB_USERNAME/playwright-ts-booking.git
git push -u origin main
```

## Common Troubleshooting

* **Browsers not found:** Run `npx playwright install` to download the browser binaries.
* **Timeouts on CI:** Increase the `navigationTimeout` or `expect.timeout` in `playwright.config.ts` if the demo site is slow to respond.
* **Flaky selectors:** Update the locator definitions in the page objects or `utils/selectors.ts` instead of scattering new selectors throughout the tests.
* **Failed bookings:** The public demo sometimes throws a client side exception during the booking step.  The tests are written to expect a successful booking but may fail if the site is temporarily unstable.  Re‑run failed tests or adjust the retry count in `playwright.config.ts`.

## Contributing

1. Update selectors in `utils/selectors.ts` if UI changes
2. Modify test data in `fixtures/testConfig.ts` for new scenarios  
3. Add new business steps in `utils/bookingSteps.ts`
4. Keep tests in `booking.spec.ts` focused on business intent

## CI/CD

GitHub Actions runs tests on all browsers. Test reports and traces uploaded as artifacts on failure.