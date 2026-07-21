"""Unit tests for calculation utilities."""
import pytest
import sys
sys.path.insert(0, 'src')

from utils.calculations import (
    calculate_tax,
    calculate_shipping,
    calculate_order_total,
    calculate_discount_amount,
    calculate_item_total,
    qualifies_for_free_shipping
)


class TestTaxCalculation:
    """Tests for tax calculation."""
    
    def test_calculate_tax_at_8_percent(self):
        """Should calculate tax at 8% rate."""
        assert calculate_tax(100) == 8
        assert calculate_tax(50) == 4
        assert calculate_tax(25) == 2
    
    def test_calculate_tax_with_decimal(self):
        """Should handle decimal tax amounts."""
        result = calculate_tax(33.33)
        assert abs(result - 2.67) < 0.01
    
    def test_calculate_tax_zero_amount(self):
        """Should return 0 for zero amount."""
        assert calculate_tax(0) == 0


class TestShippingCalculation:
    """Tests for shipping cost calculation."""
    
    def test_free_shipping_at_100(self):
        """Should offer free shipping at $100+."""
        assert calculate_shipping(100) == 0
        assert calculate_shipping(150) == 0
        assert calculate_shipping(500) == 0
    
    def test_shipping_cost_under_100(self):
        """Should charge $9.99 for orders under $100."""
        assert calculate_shipping(99) == 9.99
        assert calculate_shipping(50) == 9.99
        assert calculate_shipping(1) == 9.99
    
    def test_qualifies_for_free_shipping(self):
        """Should check free shipping threshold."""
        assert qualifies_for_free_shipping(100) == True
        assert qualifies_for_free_shipping(99) == False
        assert qualifies_for_free_shipping(500) == True


class TestOrderTotal:
    """Tests for order total calculation."""
    
    def test_calculate_order_total(self):
        """Should calculate total with subtotal, tax, and shipping."""
        subtotal = 100
        tax = 8
        shipping = 0
        total = calculate_order_total(subtotal, tax, shipping)
        assert total == 108
    
    def test_calculate_order_total_with_shipping(self):
        """Should include shipping in total."""
        subtotal = 50
        tax = 4
        shipping = 9.99
        total = calculate_order_total(subtotal, tax, shipping)
        assert abs(total - 63.99) < 0.01


class TestDiscounts:
    """Tests for discount calculations."""
    
    def test_calculate_discount_amount_10_percent(self):
        """Should calculate 10% discount."""
        result = calculate_discount_amount(100, 10)
        assert result == 10
    
    def test_calculate_discount_amount_20_percent(self):
        """Should calculate 20% discount."""
        result = calculate_discount_amount(100, 20)
        assert result == 20
    
    def test_calculate_discount_amount_zero(self):
        """Should handle zero discount."""
        result = calculate_discount_amount(100, 0)
        assert result == 0
    
    def test_calculate_discount_with_decimal(self):
        """Should handle decimal discount amounts."""
        result = calculate_discount_amount(99.99, 10)
        assert abs(result - 10) < 0.01


class TestItemTotal:
    """Tests for item total calculation."""
    
    def test_calculate_item_total(self):
        """Should calculate item total (price * quantity)."""
        assert calculate_item_total(10, 5) == 50
        assert calculate_item_total(25.50, 2) == 51.0
        assert calculate_item_total(1, 100) == 100


class TestEdgeCases:
    """Tests for edge cases."""
    
    def test_negative_values_handling(self):
        """Should handle negative values appropriately."""
        # Most should return 0 or positive value
        assert calculate_tax(-100) >= 0
    
    def test_very_large_values(self):
        """Should handle very large values."""
        result = calculate_tax(1000000)
        assert result == 80000
    
    def test_precision_rounding(self):
        """Should maintain decimal precision."""
        result = calculate_tax(12.34)
        assert abs(result - 0.9872) < 0.01
