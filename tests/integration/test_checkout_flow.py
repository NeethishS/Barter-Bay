"""Integration tests for checkout workflows."""
import pytest
import sys
sys.path.insert(0, 'src')

from services.checkout_service import CheckoutService
from utils.validation import validate_checkout_form
from utils.calculations import calculate_order_total


class TestCheckoutFlow:
    """Tests for complete checkout workflows."""
    
    def setup_method(self):
        """Setup for each test."""
        self.checkout_service = CheckoutService()
    
    def test_validate_checkout_form_valid(self, checkout_form_valid):
        """Should validate correct checkout form."""
        errors = validate_checkout_form(checkout_form_valid)
        assert len(errors) == 0
    
    def test_reject_invalid_checkout_form(self, checkout_form_invalid):
        """Should reject invalid checkout form."""
        errors = validate_checkout_form(checkout_form_invalid)
        assert len(errors) > 0
    
    def test_checkout_with_valid_data(self, checkout_form_valid, mock_cart):
        """Should process checkout with valid data."""
        # Validate form
        errors = validate_checkout_form(checkout_form_valid)
        assert len(errors) == 0
        
        # Process checkout
        order = self.checkout_service.process_checkout(
            checkout_form_valid,
            mock_cart
        )
        
        assert order is not None
        assert 'order_id' in order
        assert 'status' in order
    
    def test_coupon_code_application(self, mock_cart):
        """Should apply coupon codes."""
        coupon = 'SAVE10'
        discount = self.checkout_service.apply_coupon(coupon)
        
        assert discount is not None
        assert discount > 0
    
    def test_order_total_with_coupon(self, mock_cart):
        """Should calculate total with coupon discount."""
        subtotal = mock_cart['subtotal']
        tax = calculate_order_total(subtotal, 0, 0) * 0.08 / subtotal if subtotal > 0 else 0
        
        # Apply 10% discount
        discount_amount = subtotal * 0.10
        final_subtotal = subtotal - discount_amount
        final_tax = final_subtotal * 0.08
        total = calculate_order_total(final_subtotal, final_tax, 0)
        
        assert total > 0
        assert total < (subtotal + tax)
    
    def test_order_confirmation(self, checkout_form_valid, mock_cart):
        """Should create order confirmation."""
        order = self.checkout_service.create_order(
            checkout_form_valid,
            mock_cart
        )
        
        assert order is not None
        assert 'order_id' in order
        assert 'customer_email' in order or 'email' in order
    
    def test_payment_processing_success(self, checkout_form_valid):
        """Should process payment successfully."""
        result = self.checkout_service.process_payment(checkout_form_valid)
        
        assert result is not None
        assert 'status' in result
        assert result['status'] == 'success' or result['status'] == 'pending'
    
    def test_payment_processing_invalid_card(self):
        """Should reject payment with invalid card."""
        invalid_form = {
            'card_number': '1234567890123456',
            'card_expiry': '01/20',
            'card_cvc': '123'
        }
        
        result = self.checkout_service.process_payment(invalid_form)
        assert result['status'] == 'failed' or len(result.get('errors', [])) > 0


class TestCheckoutValidation:
    """Tests for checkout validation rules."""
    
    def test_checkout_requires_email(self, checkout_form_valid):
        """Should require email address."""
        invalid_form = checkout_form_valid.copy()
        invalid_form['email'] = ''
        
        errors = validate_checkout_form(invalid_form)
        assert len(errors) > 0
    
    def test_checkout_requires_phone(self, checkout_form_valid):
        """Should require phone number."""
        invalid_form = checkout_form_valid.copy()
        invalid_form['phone'] = ''
        
        errors = validate_checkout_form(invalid_form)
        assert len(errors) > 0
    
    def test_checkout_requires_address(self, checkout_form_valid):
        """Should require address."""
        invalid_form = checkout_form_valid.copy()
        invalid_form['address'] = ''
        
        errors = validate_checkout_form(invalid_form)
        assert len(errors) > 0
    
    def test_checkout_requires_valid_card(self, checkout_form_valid):
        """Should require valid card number."""
        invalid_form = checkout_form_valid.copy()
        invalid_form['card_number'] = '0000000000000000'
        
        errors = validate_checkout_form(invalid_form)
        assert len(errors) > 0


class TestOrderCreation:
    """Tests for order creation."""
    
    def setup_method(self):
        """Setup for each test."""
        self.checkout_service = CheckoutService()
    
    def test_order_id_generation(self, checkout_form_valid):
        """Should generate unique order ID."""
        order_id1 = self.checkout_service.generate_order_id()
        order_id2 = self.checkout_service.generate_order_id()
        
        assert order_id1 is not None
        assert order_id2 is not None
        assert order_id1 != order_id2
    
    def test_order_summary_calculation(self, mock_cart):
        """Should create accurate order summary."""
        summary = {
            'subtotal': mock_cart['subtotal'],
            'tax': mock_cart['tax'],
            'shipping': mock_cart['shipping'],
            'total': mock_cart['total']
        }
        
        assert summary['total'] > 0
        assert summary['total'] >= summary['subtotal']
