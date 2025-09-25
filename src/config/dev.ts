import type { TestConfig } from '../types';

const devConfig: TestConfig = {
  baseURL: 'https://automationintesting.online',
  defaultCheckInOffset: 64, // Use December 25, 2024 which works with the booking API
  nights: 3,
};

export default devConfig;