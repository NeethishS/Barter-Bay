/**
 * Unit tests for formatter utilities
 */

import { describe, it, expect } from 'vitest';
import {
  formatCurrency,
  formatDate,
  formatDateTime,
  formatPhone,
  formatCardNumber,
  formatCardExpiry,
  formatPercentage,
  truncateText,
  toTitleCase,
  formatNumber,
} from '../../../utils/formatters';

describe('formatters.ts', () => {
  describe('formatCurrency', () => {
    it('should format numbers as USD currency', () => {
      expect(formatCurrency(100)).toBe('$100.00');
      expect(formatCurrency(99.99)).toBe('$99.99');
      expect(formatCurrency(0)).toBe('$0.00');
    });
  });

  describe('formatDate', () => {
    it('should format dates correctly', () => {
      const date = new Date('2024-01-15');
      const result = formatDate(date);
      expect(result).toContain('January');
      expect(result).toContain('15');
      expect(result).toContain('2024');
    });

    it('should handle string dates', () => {
      const result = formatDate('2024-01-15');
      expect(result).toContain('January');
    });
  });

  describe('formatDateTime', () => {
    it('should format date and time', () => {
      const date = new Date('2024-01-15T14:30:00');
      const result = formatDateTime(date);
      expect(result).toContain('January');
      expect(result).toContain('15');
    });
  });

  describe('formatPhone', () => {
    it('should format 10-digit phone numbers', () => {
      expect(formatPhone('5551234567')).toBe('(555) 123-4567');
    });

    it('should format 11-digit phone numbers with country code', () => {
      expect(formatPhone('15551234567')).toBe('+1 (555) 123-4567');
    });

    it('should handle already formatted numbers', () => {
      const result = formatPhone('(555) 123-4567');
      expect(result).toContain('555');
      expect(result).toContain('123');
      expect(result).toContain('4567');
    });
  });

  describe('formatCardNumber', () => {
    it('should format card numbers with spaces', () => {
      expect(formatCardNumber('4532015112830366')).toBe('4532 0151 1283 0366');
    });
  });

  describe('formatCardExpiry', () => {
    it('should format card expiry date', () => {
      expect(formatCardExpiry('1224')).toBe('12/24');
      expect(formatCardExpiry('12/24')).toBe('12/24');
    });
  });

  describe('formatPercentage', () => {
    it('should format percentages correctly', () => {
      expect(formatPercentage(0.1)).toBe('10%');
      expect(formatPercentage(0.5)).toBe('50%');
      expect(formatPercentage(0.125, 1)).toBe('12.5%');
    });
  });

  describe('truncateText', () => {
    it('should truncate long text', () => {
      const longText = 'This is a very long text that needs truncation';
      const result = truncateText(longText, 20);
      expect(result).toContain('...');
      expect(result.length).toBeLessThanOrEqual(23);
    });

    it('should not truncate short text', () => {
      expect(truncateText('Short text', 20)).toBe('Short text');
    });
  });

  describe('toTitleCase', () => {
    it('should convert to title case', () => {
      expect(toTitleCase('hello world')).toBe('Hello World');
      expect(toTitleCase('HELLO WORLD')).toBe('Hello World');
    });
  });

  describe('formatNumber', () => {
    it('should format numbers with thousand separators', () => {
      expect(formatNumber(1000)).toBe('1,000');
      expect(formatNumber(1000000)).toBe('1,000,000');
    });

    it('should handle decimals', () => {
      expect(formatNumber(1000.5, 2)).toBe('1,000.50');
    });
  });
});
