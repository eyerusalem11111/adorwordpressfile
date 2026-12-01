export interface PasswordCheckResult {
  isValid: boolean;
  hasMinMaxLen: boolean; // >= 8 and <= 24 chars
  hasUpper: boolean;
  hasLower: boolean;
  hasSpecial: boolean;
  hasNumber: boolean;
  length: number;
}

export const SPECIAL_CHAR_REGEX = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/;

export function validatePassword(password: string): PasswordCheckResult {
  const len = password.length;
  const hasMinMaxLen = len >= 8 && len <= 24;
  const hasUpper = /[A-Z]/.test(password);
  const hasLower = /[a-z]/.test(password);
  const hasSpecial = SPECIAL_CHAR_REGEX.test(password);
  const hasNumber = /[0-9]/.test(password);

  const isValid = hasMinMaxLen && hasUpper && hasLower && hasSpecial;

  return {
    isValid,
    hasMinMaxLen,
    hasUpper,
    hasLower,
    hasSpecial,
    hasNumber,
    length: len,
  };
}

export function generateStrongPassword(): string {
  const upper = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
  const lower = 'abcdefghjkmnpqrstuvwxyz';
  const numbers = '23456789';
  const specials = '!@#$%^&*+=-';

  // Build a 12-character strong compliant password (strictly > 8 and < 15)
  let result = 'Ador';
  // Add uppercase
  result += upper[Math.floor(Math.random() * upper.length)];
  // Add special
  result += specials[Math.floor(Math.random() * specials.length)];
  // Add number
  result += numbers[Math.floor(Math.random() * numbers.length)];
  result += numbers[Math.floor(Math.random() * numbers.length)];
  // Add lowercase
  result += lower[Math.floor(Math.random() * lower.length)];
  result += specials[Math.floor(Math.random() * specials.length)];
  result += upper[Math.floor(Math.random() * upper.length)];
  result += lower[Math.floor(Math.random() * lower.length)];

  // Ensure length is strictly between 9 and 14
  return result.slice(0, 12);
}
