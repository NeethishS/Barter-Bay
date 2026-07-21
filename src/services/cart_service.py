"""Cart service for managing shopping cart operations."""


class CartService:
    """Service for cart operations."""
    
    @staticmethod
    def add_to_cart(product, quantity, cart=None):
        """Add product to cart."""
        if not product or quantity <= 0:
            return {'items': [], 'subtotal': 0, 'tax': 0, 'shipping': 0, 'total': 0}
        
        # Initialize or use existing cart
        if cart is None:
            items = []
        else:
            items = cart.get('items', [])
        
        # Check if product already in cart
        found = False
        for item in items:
            if item['id'] == product['id']:
                item['quantity'] += quantity
                found = True
                break
        
        # Add new item if not found
        if not found:
            items.append({
                'id': product['id'],
                'name': product['name'],
                'price': product['price'],
                'quantity': quantity
            })
        
        # Calculate totals
        subtotal = round(sum(item['price'] * item['quantity'] for item in items), 2)
        tax = round(subtotal * 0.08, 2)
        shipping = 0 if subtotal >= 100 else 9.99
        total = round(subtotal + tax + shipping, 2)
        
        return {
            'items': items,
            'subtotal': subtotal,
            'tax': tax,
            'shipping': shipping,
            'total': total
        }
    
    @staticmethod
    def remove_from_cart(cart, item_id):
        """Remove item from cart."""
        if not cart or 'items' not in cart:
            return cart
        
        cart['items'] = [item for item in cart['items'] if item['id'] != item_id]
        return cart
    
    @staticmethod
    def update_quantity(cart, item_id, quantity):
        """Update item quantity in cart."""
        if not cart or 'items' not in cart or quantity <= 0:
            return cart
        
        for item in cart['items']:
            if item['id'] == item_id:
                item['quantity'] = quantity
        
        return cart
    
    @staticmethod
    def clear_cart(cart):
        """Clear all items from cart."""
        return {'items': [], 'subtotal': 0, 'tax': 0, 'shipping': 0, 'total': 0}
    
    @staticmethod
    def get_item_count(cart):
        """Get total number of items in cart."""
        if not cart or 'items' not in cart:
            return 0
        
        return sum(item.get('quantity', 1) for item in cart['items'])
    
    @staticmethod
    def get_cart_subtotal(cart):
        """Get cart subtotal."""
        if not cart:
            return 0
        
        return cart.get('subtotal', 0)
