"""Unit tests for validation utilities."""
import pytest
import sys
sys.path.insert(0, 'src')

from utils.validation import (
    validate_email,
    validate_phone,
    validate_zip_code,
    validate_card_number,
    validate_card_expiry,
    validate_cvc,
    validate_password,
    validate_checkout_form
)


class TestEmailValidation:
    """Tests for email validation."""
    
    def test_valid_email(self):
        """Should validate correct email format."""
        assert validate_email("user@example.com") == True
        assert validate_email("test.user@example.co.uk") == True
        assert validate_email("user+tag@example.com") == True
    
    def test_invalid_email_format(self):
        """Should reject invalid email format."""
        assert validate_email("userexample.com") == False
        assert validate_email("user@") == False
        assert validate_email("@example.com") == False
    
    def test_empty_email(self):
        """Should reject empty email."""
        assert validate_email("") == False


class TestPhoneValidation:
    """Tests for phone number validation."""
    
    def test_valid_phone_format(self):
        """Should validate correct phone formats."""
        assert validate_phone("(555) 123-4567") == True
        assert validate_phone("555-123-4567") == True
        assert validate_phone("5551234567") == True
    
    def test_invalid_phone_format(self):
        """Should reject invalid phone format."""
        assert validate_phone("123") == False
        assert validate_phone("phone") == False
        assert validate_phone("") == False
    
    def test_phone_too_short(self):
        """Should reject phone numbers that are too short."""
        assert validate_phone("12345") == False


class TestZipCodeValidation:
    """Tests for ZIP code validation."""
    
    def test_valid_zip_code(self):
        """Should validate correct ZIP codes."""
        assert validate_zip_code("10001") == True
        assert validate_zip_code("90210") == True
    
    def test_invalid_zip_code_length(self):
        """Should reject ZIP codes with invalid length."""
        assert validate_zip_code("100") == False
        assert validate_zip_code("100001") == False
    
    def test_invalid_zip_code_format(self):
        """Should reject non-numeric ZIP codes."""
        assert validate_zip_code("ABCDE") == False


class TestCreditCardValidation:
    """Tests for credit card validation."""
    
    def test_valid_card_number_luhn(self):
        """Should validate card number with Luhn algorithm."""
        # Valid test card numbers (use 4532015112830366 which is known valid)
        assert validate_card_number("4532015112830366") == True
    
    def test_invalid_card_number_luhn(self):
        """Should reject invalid card numbers."""
        assert validate_card_number("1234567890123456") == False
        assert validate_card_number("0000000000000000") == False
    
    def test_card_number_wrong_length(self):
        """Should reject card numbers with wrong length."""
        assert validate_card_number("123456") == False
        assert validate_card_number("12345678901234567") == False


class TestCardExpiryValidation:
    """Tests for card expiry validation."""
    
    def test_valid_future_expiry(self):
        """Should validate future expiry dates."""
        assert validate_card_expiry("12/25") == True
        assert validate_card_expiry("01/26") == True
    
    def test_invalid_past_expiry(self):
        """Should reject expired cards."""
        assert validate_card_expiry("01/20") == False
        assert validate_card_expiry("12/18") == False
    
    def test_invalid_expiry_format(self):
        """Should reject invalid format."""
        assert validate_card_expiry("2025") == False
        assert validate_card_expiry("invalid") == False


class TestCVCValidation:
    """Tests for CVC validation."""
    
    def test_valid_cvc_3_digits(self):
        """Should validate 3-digit CVC."""
        assert validate_cvc("123") == True
        assert validate_cvc("000") == True
        assert validate_cvc("999") == True
    
    def test_valid_cvc_4_digits(self):
        """Should validate 4-digit CVC."""
        assert validate_cvc("1234") == True
        assert validate_cvc("0000") == True
    
    def test_invalid_cvc_length(self):
        """Should reject CVC with invalid length."""
        assert validate_cvc("12") == False
        assert validate_cvc("12345") == False
    
    def test_invalid_cvc_format(self):
        """Should reject non-numeric CVC."""
        assert validate_cvc("ABC") == False


class TestPasswordValidation:
    """Tests for password validation."""
    
    def test_valid_strong_password(self):
        """Should validate strong passwords."""
        assert validate_password("StrongPass123!") == True
        assert validate_password("MyPassword@2024") == True
    
    def test_weak_password(self):
        """Should reject weak passwords."""
        assert validate_password("123") == False
        assert validate_password("password") == False
        assert validate_password("abc") == False


class TestFormValidation:
    """Tests for complete form validation."""
    
    def test_validate_checkout_form_valid(self, checkout_form_valid):
        """Should validate correct checkout form."""
        errors = validate_checkout_form(checkout_form_valid)
        assert len(errors) == 0
    
    def test_validate_checkout_form_invalid(self, checkout_form_invalid):
        """Should detect errors in invalid form."""
        errors = validate_checkout_form(checkout_form_invalid)
        assert len(errors) > 0
        assert "email" in errors or "card" in errors
    
    def test_checkout_form_missing_fields(self):
        """Should detect missing required fields."""
        incomplete_form = {
            "email": "user@example.com"
            # Missing other fields
        }
        errors = validate_checkout_form(incomplete_form)
        assert len(errors) > 0


class TestEdgeCases:
    """Tests for edge cases."""
    
    def test_empty_string_validation(self):
        """Should handle empty strings."""
        assert validate_email("") == False
        assert validate_phone("") == False
        assert validate_zip_code("") == False
    
    def test_whitespace_validation(self):
        """Should handle whitespace."""
        assert validate_email("   ") == False
        assert validate_phone("   ") == False
    
    def test_special_characters(self):
        """Should handle special characters appropriately."""
        assert validate_email("user+tag@example.com") == True
        assert validate_phone("(555) 123-4567") == True
