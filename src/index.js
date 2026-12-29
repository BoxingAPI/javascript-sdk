/**
 * The official JavaScript client for the Boxing API: https://boxingapi.net
 *
 * Runs on Node 18 or newer, Deno, Bun and Cloudflare Workers, with no dependencies.
 */
export { BoxingAPI, BASE_URL } from './client.js';
export { Answer } from './answer.js';
export {
  BoxingAPIError, ConnectionError, APIError, AuthenticationError, UpgradeRequiredError,
  NotFoundError, ValidationError, RateLimitError, QuotaExceededError, ServerError,
} from './errors.js';
export { VERSION } from './version.js';
