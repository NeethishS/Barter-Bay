"""Calculation utilities for pricing, tax, and shipping."""


def calculate_tax(subtotal, rate=0.08):
    """Calculate tax amount (default 8%)."""
    if subtotal < 0:
        return 0
    return round(subtotal * rate, 2)


def calculate_shipping(subtotal):
    """Calculate shipping cost ($9.99, free at $100+)."""
    return 0 if subtotal >= 100 else 9.99


def calculate_order_total(subtotal, tax, shipping):
    """Calculate complete order total."""
    return round(subtotal + tax + shipping, 2)


def calculate_discount_amount(subtotal, percentage):
    """Calculate discount amount from percentage."""
    return round(subtotal * (percentage / 100), 2)


def calculate_item_total(price, quantity):
    """Calculate total for item (price * quantity)."""
    return round(price * quantity, 2)


def qualifies_for_free_shipping(subtotal):
    """Check if order qualifies for free shipping ($100+)."""
    return subtotal >= 100
