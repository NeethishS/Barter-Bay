/**
 * Validation utility functions for forms and data
 */

import { VALIDATION_MESSAGES } from './constants';
import type { ValidationError } from '../types';

/**
 * Validate email address
 */
export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Validate phone number (US format)
 */
export const validatePhone = (phone: string): boolean => {
  const phoneRegex = /^(\+1)?[-.\s]?\(?[0-9]{3}\)?[-.\s]?[0-9]{3}[-.\s]?[0-9]{4}$/;
  return phoneRegex.test(phone.replace(/\s+/g, ''));
};

/**
 * Validate ZIP code (US format)
 */
export const validateZipCode = (zipCode: string): boolean => {
  const zipRegex = /^\d{5}(-\d{4})?$/;
  return zipRegex.test(zipCode);
};

/**
 * Validate credit card number (Luhn algorithm)
 */
export const validateCardNumber = (cardNumber: string): boolean => {
  const cleaned = cardNumber.replace(/\s+/g, '');
  if (!/^\d{13,19}$/.test(cleaned)) return false;

  let sum = 0;
  let isEven = false;

  for (let i = cleaned.length - 1; i >= 0; i--) {
    let digit = parseInt(cleaned[i], 10);

    if (isEven) {
      digit *= 2;
      if (digit > 9) {
        digit -= 9;
      }
    }

    sum += digit;
    isEven = !isEven;
  }

  return sum % 10 === 0;
};

/**
 * Validate credit card expiry date
 */
export const validateCardExpiry = (expiry: string): boolean => {
  const [month, year] = expiry.split('/').map((s) => s.trim());

  if (!month || !year) return false;

  const monthNum = parseInt(month, 10);
  const yearNum = parseInt(year, 10);

  if (monthNum < 1 || monthNum > 12) return false;
  if (year.length === 2) {
    const fullYear = 2000 + yearNum;
    const now = new Date();
    const currentYear = now.getFullYear();
    const currentMonth = now.getMonth() + 1;

    if (fullYear < currentYear) return false;
    if (fullYear === currentYear && monthNum < currentMonth) return false;
  }

  return true;
};

/**
 * Validate CVC/CVV
 */
export const validateCVC = (cvc: string): boolean => {
  return /^\d{3,4}$/.test(cvc);
};

/**
 * Validate password strength
 */
export const validatePassword = (password: string): boolean => {
  return password.length >= 6;
};

/**
 * Validate required field
 */
export const validateRequired = (value: string): boolean => {
  return value.trim().length > 0;
};

/**
 * Validate passwords match
 */
export const validatePasswordsMatch = (
  password: string,
  confirmPassword: string
): boolean => {
  return password === confirmPassword;
};

/**
 * Validate form data (returns array of validation errors)
 */
export const validateCheckoutForm = (formData: Record<string, any>): ValidationError[] => {
  const errors: ValidationError[] = [];

  // Email validation
  if (!validateRequired(formData.email)) {
    errors.push({ field: 'email', message: VALIDATION_MESSAGES.REQUIRED_FIELD });
  } else if (!validateEmail(formData.email)) {
    errors.push({ field: 'email', message: VALIDATION_MESSAGES.INVALID_EMAIL });
  }

  // Phone validation
  if (!validateRequired(formData.phone)) {
    errors.push({ field: 'phone', message: VALIDATION_MESSAGES.REQUIRED_FIELD });
  } else if (!validatePhone(formData.phone)) {
    errors.push({ field: 'phone', message: VALIDATION_MESSAGES.INVALID_PHONE });
  }

  // Card number validation
  if (!validateRequired(formData.cardNumber)) {
    errors.push({ field: 'cardNumber', message: VALIDATION_MESSAGES.REQUIRED_FIELD });
  } else if (!validateCardNumber(formData.cardNumber)) {
    errors.push({ field: 'cardNumber', message: VALIDATION_MESSAGES.INVALID_CARD_NUMBER });
  }

  // Expiry validation
  if (!validateRequired(formData.cardExpiry)) {
    errors.push({ field: 'cardExpiry', message: VALIDATION_MESSAGES.REQUIRED_FIELD });
  } else if (!validateCardExpiry(formData.cardExpiry)) {
    errors.push({ field: 'cardExpiry', message: VALIDATION_MESSAGES.INVALID_EXPIRY });
  }

  // CVC validation
  if (!validateRequired(formData.cardCVC)) {
    errors.push({ field: 'cardCVC', message: VALIDATION_MESSAGES.REQUIRED_FIELD });
  } else if (!validateCVC(formData.cardCVC)) {
    errors.push({ field: 'cardCVC', message: VALIDATION_MESSAGES.INVALID_CVC });
  }

  return errors;
};
