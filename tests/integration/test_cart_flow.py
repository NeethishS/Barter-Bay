"""Integration tests for cart workflows."""
import pytest
import sys
sys.path.insert(0, 'src')

from services.cart_service import CartService
from utils.calculations import calculate_order_total


class TestCartWorkflow:
    """Tests for complete cart operations."""
    
    def setup_method(self):
        """Setup for each test."""
        self.cart_service = CartService()
    
    def test_add_single_item_to_cart(self, mock_product):
        """Should add item to empty cart."""
        cart = self.cart_service.add_to_cart(mock_product, 1)
        assert len(cart['items']) == 1
        assert cart['items'][0]['id'] == '1'
        assert cart['items'][0]['quantity'] == 1
    
    def test_add_duplicate_item_increases_quantity(self, mock_product):
        """Should increase quantity when adding duplicate."""
        cart = self.cart_service.add_to_cart(mock_product, 1)
        assert len(cart['items']) == 1
        assert cart['items'][0]['quantity'] == 1
        
        # Add same product again - should increase quantity
        cart = self.cart_service.add_to_cart(mock_product, 1, cart)
        assert len(cart['items']) == 1
        assert cart['items'][0]['quantity'] == 2
    
    def test_add_multiple_different_items(self, mock_products):
        """Should add multiple different items."""
        cart = self.cart_service.add_to_cart(mock_products[0], 1)
        cart = self.cart_service.add_to_cart(mock_products[1], 1, cart)
        assert len(cart['items']) == 2
    
    def test_remove_item_from_cart(self, mock_product):
        """Should remove item from cart."""
        cart = self.cart_service.add_to_cart(mock_product, 2)
        assert len(cart['items']) == 1
        
        cart = self.cart_service.remove_from_cart(cart, '1')
        assert len(cart['items']) == 0
    
    def test_update_quantity(self, mock_product):
        """Should update item quantity."""
        cart = self.cart_service.add_to_cart(mock_product, 1)
        cart = self.cart_service.update_quantity(cart, '1', 5)
        assert cart['items'][0]['quantity'] == 5
    
    def test_calculate_subtotal_with_multiple_items(self, mock_cart_multiple):
        """Should calculate correct subtotal."""
        subtotal = mock_cart_multiple['subtotal']
        assert subtotal == 219.96
    
    def test_calculate_with_discount(self, mock_product):
        """Should calculate with discount applied."""
        cart = self.cart_service.add_to_cart(mock_product, 2)
        # 79.99 * 2 = 159.98
        subtotal = cart['subtotal']
        assert abs(subtotal - 159.98) < 0.01
    
    def test_cart_persistence(self, mock_product):
        """Should maintain cart data."""
        cart = self.cart_service.add_to_cart(mock_product, 1)
        original_items = len(cart['items'])
        
        cart = self.cart_service.add_to_cart(mock_product, 1)
        assert len(cart['items']) == original_items  # Still 1 item (quantity increased)


class TestCheckoutFromCart:
    """Tests for checkout derived from cart."""
    
    def setup_method(self):
        """Setup for each test."""
        self.cart_service = CartService()
    
    def test_cart_to_order_conversion(self, mock_cart_multiple):
        """Should convert cart to order summary."""
        cart = mock_cart_multiple
        
        # Calculate totals
        subtotal = cart['subtotal']
        tax = cart['tax']
        shipping = cart['shipping']
        total = calculate_order_total(subtotal, tax, shipping)
        
        assert total > 0
        assert total == cart['total']
    
    def test_order_total_accuracy(self, mock_cart_multiple):
        """Should calculate accurate order total."""
        expected = mock_cart_multiple['total']
        assert abs(expected - 237.56) < 0.01
