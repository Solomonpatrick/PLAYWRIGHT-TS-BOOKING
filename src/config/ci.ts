import type { TestConfig } from '../types';

const ciConfig: TestConfig = {
  baseURL: process.env.BASE_URL || 'https://automationintesting.online',
  defaultCheckInOffset: 7,
  nights: 3,
};

export default ciConfig;