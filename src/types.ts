/**
 * Configuration values used by tests and utilities.  Different environments
 * (dev vs CI) can provide their own values by exporting objects from
 * `src/config/dev.ts` or `src/config/ci.ts`.
 */
export interface TestConfig {
  /** The base URL of the application under test. */
  baseURL: string;
  /** How many days from today to pick the check‑in date. */
  defaultCheckInOffset: number;
  /** How many nights to stay (check‑out = check‑in + nights). */
  nights: number;
}