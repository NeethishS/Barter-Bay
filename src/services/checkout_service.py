"""Checkout service for processing orders."""
import uuid
from datetime import datetime, timedelta


class CheckoutService:
    """Service for checkout operations."""
    
    COUPON_CODES = {
        'SAVE10': 0.10,
        'SAVE20': 0.20,
        'SAVE50': 0.50
    }
    
    @staticmethod
    def process_checkout(form, cart):
        """Process checkout with form data and cart."""
        if not form or not cart:
            return {'status': 'failed', 'message': 'Invalid form or cart'}
        
        return {
            'order_id': CheckoutService.generate_order_id(),
            'status': 'success',
            'cart': cart,
            'customer_email': form.get('email')
        }
    
    @staticmethod
    def generate_order_id():
        """Generate unique order ID."""
        unique_id = uuid.uuid4().hex[:8].upper()
        return f"ORD-{unique_id}"
    
    @staticmethod
    def apply_coupon(coupon_code):
        """Apply coupon code and return discount percentage."""
        if not coupon_code:
            return 0
        
        return CheckoutService.COUPON_CODES.get(coupon_code, 0)
    
    @staticmethod
    def validate_coupon(coupon_code):
        """Validate if coupon code is valid."""
        if not coupon_code:
            return False
        
        return coupon_code in CheckoutService.COUPON_CODES
    
    @staticmethod
    def create_order(form, cart):
        """Create order from checkout form and cart."""
        if not form or not cart:
            return None
        
        return {
            'order_id': CheckoutService.generate_order_id(),
            'customer_email': form.get('email'),
            'customer_phone': form.get('phone'),
            'customer_address': form.get('address'),
            'cart': cart,
            'created_at': datetime.now().isoformat()
        }
    
    @staticmethod
    def process_payment(form):
        """Process payment."""
        if not form or not form.get('card_number'):
            return {'status': 'failed', 'errors': ['Missing payment information']}
        
        # Basic validation
        card_number = form.get('card_number', '')
        if card_number == '0000000000000000' or card_number == '1234567890123456':
            return {'status': 'failed', 'errors': ['Invalid card number']}
        
        return {'status': 'success', 'message': 'Payment processed'}
    
    @staticmethod
    def get_estimated_delivery_date(shipping_days=3):
        """Get estimated delivery date."""
        delivery_date = datetime.now() + timedelta(days=shipping_days)
        return delivery_date.strftime("%m/%d/%Y")
