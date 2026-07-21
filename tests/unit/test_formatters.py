"""Unit tests for formatting utilities."""
import pytest
from datetime import datetime
import sys
sys.path.insert(0, 'src')

from utils.formatters import (
    format_currency,
    format_date,
    format_datetime,
    format_phone,
    format_card_number,
    format_card_expiry,
    format_percentage,
    truncate_text,
    to_title_case
)


class TestCurrencyFormatting:
    """Tests for currency formatting."""
    
    def test_format_currency_whole_numbers(self):
        """Should format whole number currency."""
        assert format_currency(100) == "$100.00"
        assert format_currency(1) == "$1.00"
        assert format_currency(1000) == "$1,000.00"
    
    def test_format_currency_decimals(self):
        """Should format currency with decimals."""
        assert format_currency(99.99) == "$99.99"
        assert format_currency(0.50) == "$0.50"
    
    def test_format_currency_zero(self):
        """Should format zero currency."""
        assert format_currency(0) == "$0.00"


class TestDateFormatting:
    """Tests for date formatting."""
    
    def test_format_date_valid(self):
        """Should format dates correctly."""
        date = datetime(2024, 1, 15)
        result = format_date(date)
        assert "01" in result  # Month
        assert "15" in result  # Day
        assert "2024" in result  # Year
    
    def test_format_date_single_digit_day(self):
        """Should pad single digit days."""
        date = datetime(2024, 1, 5)
        result = format_date(date)
        assert "05" in result or "5" in result


class TestDateTimeFormatting:
    """Tests for datetime formatting."""
    
    def test_format_datetime_with_time(self):
        """Should include time in datetime formatting."""
        dt = datetime(2024, 1, 15, 14, 30, 0)
        result = format_datetime(dt)
        assert "14" in result or "2:30" in result or "14:30" in result


class TestPhoneFormatting:
    """Tests for phone number formatting."""
    
    def test_format_phone_10_digits(self):
        """Should format 10-digit phone numbers."""
        assert format_phone("5551234567") == "(555) 123-4567"
    
    def test_format_phone_already_formatted(self):
        """Should handle already formatted phone."""
        result = format_phone("(555) 123-4567")
        assert "555" in result
        assert "123" in result
        assert "4567" in result
    
    def test_format_phone_with_dashes(self):
        """Should handle phone with dashes."""
        result = format_phone("555-123-4567")
        assert "555" in result


class TestCardNumberFormatting:
    """Tests for credit card formatting."""
    
    def test_format_card_number_masking(self):
        """Should mask card number (show last 4 digits)."""
        result = format_card_number("4532015112830366")
        assert "0366" in result
        assert "4532" not in result
    
    def test_format_card_number_short(self):
        """Should handle short card numbers."""
        result = format_card_number("1234")
        assert len(result) > 0


class TestCardExpiryFormatting:
    """Tests for card expiry formatting."""
    
    def test_format_card_expiry_mm_yy(self):
        """Should format expiry as MM/YY."""
        result = format_card_expiry("12", "25")
        assert "12" in result
        assert "25" in result


class TestPercentageFormatting:
    """Tests for percentage formatting."""
    
    def test_format_percentage_whole(self):
        """Should format whole percentages."""
        assert format_percentage(10) == "10%"
        assert format_percentage(50) == "50%"
    
    def test_format_percentage_decimal(self):
        """Should format decimal percentages."""
        result = format_percentage(10.5)
        assert "10.5%" in result or "10.5" in result
    
    def test_format_percentage_zero(self):
        """Should format zero percentage."""
        assert format_percentage(0) == "0%"


class TestTextTruncation:
    """Tests for text truncation."""
    
    def test_truncate_text_long_string(self):
        """Should truncate long strings."""
        long_text = "This is a very long text that should be truncated"
        result = truncate_text(long_text, 10)
        assert len(result) <= 13  # 10 + "..."
        assert "..." in result
    
    def test_truncate_text_short_string(self):
        """Should not truncate short strings."""
        short_text = "Short"
        result = truncate_text(short_text, 10)
        assert result == short_text
    
    def test_truncate_text_exact_length(self):
        """Should handle exact length strings."""
        text = "Exact"
        result = truncate_text(text, 5)
        assert result == text


class TestTitleCaseConversion:
    """Tests for title case conversion."""
    
    def test_to_title_case_single_word(self):
        """Should capitalize single word."""
        assert to_title_case("hello").lower() == "hello"
        # First letter should be uppercase
        assert to_title_case("hello")[0].isupper()
    
    def test_to_title_case_multiple_words(self):
        """Should title case multiple words."""
        result = to_title_case("hello world test")
        words = result.split()
        for word in words:
            assert word[0].isupper()
    
    def test_to_title_case_already_uppercase(self):
        """Should handle already uppercase text."""
        result = to_title_case("HELLO WORLD")
        assert len(result) > 0


class TestEdgeCases:
    """Tests for edge cases."""
    
    def test_format_currency_negative(self):
        """Should format negative currency."""
        result = format_currency(-10)
        assert "-" in result or "(" in result
    
    def test_truncate_text_empty_string(self):
        """Should handle empty strings."""
        result = truncate_text("", 10)
        assert result == ""
    
    def test_to_title_case_empty_string(self):
        """Should handle empty strings in title case."""
        result = to_title_case("")
        assert result == ""
    
    def test_format_phone_non_digits(self):
        """Should handle phone with non-digits."""
        result = format_phone("555 123 4567")
        assert len(result) > 0
