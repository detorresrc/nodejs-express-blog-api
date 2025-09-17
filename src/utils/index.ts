/**
 * @copyright 2025 detorresrc
 * @license Apache-2.0
*/

export const generateUsername = (): string => {
  const usernamePrefix = 'user-';
  const randomChars = Math.random().toString(36).slice(2);
  const username = usernamePrefix + randomChars;

  return username;
}