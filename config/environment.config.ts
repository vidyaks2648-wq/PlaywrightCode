/**
 * Environment configuration
 * Maps environment names to their corresponding base URLs
 * 
 * Usage (case-insensitive - both work):
 *   ENVIRONMENT=STG npx playwright test    # Uses STG (uppercase - recommended)
 *   environment=stg npx playwright test    # Uses STG (lowercase - also works)
 *   ENVIRONMENT=TEST npx playwright test    # Uses TEST (default)
 */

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
  // Check for environment variable in multiple case variations
  const envVar = env ||
    process.env.ENVIRONMENT ||
    process.env.environment ||
    process.env.Environment ||
    'TEST';

  // Default to TEST if no environment is specified
  const environment = envVar.toUpperCase() as Environment;

  if (environment in environmentConfig) {
    return environmentConfig[environment].baseUrl;
  }

  // Fallback to TEST if invalid environment is provided
  console.warn(`Invalid environment "${environment}", defaulting to TEST`);
  return environmentConfig.TEST.baseUrl;
}
