import dev from './dev';
import ci from './ci';
import type { TestConfig } from '../types';

/**
 * Select configuration based on the runtime environment.  When the CI
 * environment variable is truthy or NODE_ENV === 'ci' the CI config will be
 * used.  Otherwise fall back to the dev config.
 */
const config: TestConfig = process.env.CI || process.env.NODE_ENV === 'ci' ? ci : dev;

export default config;