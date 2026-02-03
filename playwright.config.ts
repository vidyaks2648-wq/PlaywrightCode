// @ts-check
import { defineConfig } from '@playwright/test';

const isHeadless = false;

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * Environment Configuration:
 * Set the ENVIRONMENT variable to specify which environment to use:
 * - TEST: https://ptweb.lysto.io/ (default)
 * - STG: https://studio.lysto.io/
 * - PROD: Production URL
 * - DEV: Development URL
 * 
 * Usage (case-insensitive - both work):
 *   npx playwright test                    # Uses TEST (default)
 *   ENVIRONMENT=STG npx playwright test    # Uses STG (uppercase - recommended)
 *   environment=stg npx playwright test    # Uses STG (lowercase - also works)
 *   ENVIRONMENT=TEST npx playwright test    # Uses TEST
 */

// Environment URLs configuration
export const environmentConfig = {
  STG: {
    baseUrl: 'https://studio.lysto.io',
  },
  TEST: {
    baseUrl: 'https://ptweb.lysto.io/',
  },
  PROD: {
    baseUrl: 'https://studio.lysto.io',
  },
  DEV: {
    baseUrl: 'http://localhost:3000',
  },
} as const;

export type Environment = keyof typeof environmentConfig;

/**
 * Get the base URL for the specified environment
 * @param env - Environment name (STG, TEST, PROD, DEV)
 * @returns Base URL string
 */
export function getBaseUrl(env?: Environment): string {
  // Default to TEST if no environment is specified
  const environment = (env || process.env.ENVIRONMENT || 'TEST').toUpperCase() as Environment;

  if (environment in environmentConfig) {
    return environmentConfig[environment].baseUrl;
  }

  // Fallback to TEST if invalid environment is provided
  console.warn(`Invalid environment "${environment}", defaulting to TEST`);
  return environmentConfig.TEST.baseUrl;
}

/**
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testDir: './tests',
  /* Maximum time one test can run for */
  timeout: 60000, // 60 seconds (default is 30000ms / 30 seconds)
  /* Run tests in files in parallel */
  // fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  /* Opt out of parallel tests on CI. */
  workers: 1,
  // workers: process.env.CI ? 1 : undefined,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: 'html',
  use: {
    trace: 'on-first-retry',
    // headless: false,
    video: 'off',
    screenshot: 'off',
  },

  /* Configure projects for major browsers */
  projects: [
    {
      name: 'chromium',
      use: {
        headless: isHeadless,
        // In headless mode: fixed viewport. In headed mode: viewport null (use window size)
        viewport: isHeadless ? { width: 1920, height: 1080 } : null,
        launchOptions: {
          // In headed mode, explicitly set window size
          args: isHeadless
            ? []
            : ['--window-size=1920,1080'], // forces headed window to full HD
        },
      },
    },
  ],
});

