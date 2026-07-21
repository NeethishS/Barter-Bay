/**
 * Unit tests for validation utilities
 */

import { describe, it, expect } from 'vitest';
import {
  validateEmail,
  validatePhone,
  validateZipCode,
  validateCardNumber,
  validateCardExpiry,
  validateCVC,
  validatePassword,
  validateRequired,
  validatePasswordsMatch,
} from '../../../utils/validation';

describe('validation.ts', () => {
  describe('validateEmail', () => {
    it('should validate correct emails', () => {
      expect(validateEmail('test@example.com')).toBe(true);
      expect(validateEmail('user.name@domain.co.uk')).toBe(true);
    });

    it('should reject invalid emails', () => {
      expect(validateEmail('invalid')).toBe(false);
      expect(validateEmail('invalid@')).toBe(false);
      expect(validateEmail('@example.com')).toBe(false);
    });
  });

  describe('validatePhone', () => {
    it('should validate US phone numbers', () => {
      expect(validatePhone('(555) 123-4567')).toBe(true);
      expect(validatePhone('555-123-4567')).toBe(true);
      expect(validatePhone('5551234567')).toBe(true);
      expect(validatePhone('+1 (555) 123-4567')).toBe(true);
    });

    it('should reject invalid phone numbers', () => {
      expect(validatePhone('123')).toBe(false);
      expect(validatePhone('abcd')).toBe(false);
    });
  });

  describe('validateZipCode', () => {
    it('should validate US zip codes', () => {
      expect(validateZipCode('12345')).toBe(true);
      expect(validateZipCode('12345-6789')).toBe(true);
    });

    it('should reject invalid zip codes', () => {
      expect(validateZipCode('1234')).toBe(false);
      expect(validateZipCode('123456')).toBe(false);
    });
  });

  describe('validateCardNumber', () => {
    it('should validate card numbers using Luhn algorithm', () => {
      expect(validateCardNumber('4532015112830366')).toBe(true);
    });

    it('should reject invalid card numbers', () => {
      expect(validateCardNumber('1234567890123456')).toBe(false);
      expect(validateCardNumber('invalid')).toBe(false);
    });
  });

  describe('validateCardExpiry', () => {
    it('should validate future expiry dates', () => {
      const futureDate = String(new Date().getFullYear() + 1);
      expect(validateCardExpiry(`12/${futureDate.slice(-2)}`)).toBe(true);
    });

    it('should reject invalid expiry dates', () => {
      expect(validateCardExpiry('13/24')).toBe(false); // Invalid month
      expect(validateCardExpiry('01/20')).toBe(false); // Past date
    });
  });

  describe('validateCVC', () => {
    it('should validate 3-4 digit CVC', () => {
      expect(validateCVC('123')).toBe(true);
      expect(validateCVC('1234')).toBe(true);
    });

    it('should reject invalid CVC', () => {
      expect(validateCVC('12')).toBe(false);
      expect(validateCVC('12345')).toBe(false);
      expect(validateCVC('abc')).toBe(false);
    });
  });

  describe('validatePassword', () => {
    it('should validate passwords with 6+ characters', () => {
      expect(validatePassword('password123')).toBe(true);
      expect(validatePassword('123456')).toBe(true);
    });

    it('should reject passwords with < 6 characters', () => {
      expect(validatePassword('12345')).toBe(false);
      expect(validatePassword('')).toBe(false);
    });
  });

  describe('validateRequired', () => {
    it('should validate non-empty strings', () => {
      expect(validateRequired('value')).toBe(true);
    });

    it('should reject empty or whitespace-only strings', () => {
      expect(validateRequired('')).toBe(false);
      expect(validateRequired('   ')).toBe(false);
    });
  });

  describe('validatePasswordsMatch', () => {
    it('should return true when passwords match', () => {
      expect(validatePasswordsMatch('password123', 'password123')).toBe(true);
    });

    it('should return false when passwords do not match', () => {
      expect(validatePasswordsMatch('password123', 'password124')).toBe(false);
    });
  });
});
