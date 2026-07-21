"""Validation utilities for forms, emails, cards, etc."""
import re


def validate_email(email):
    """Validate email format."""
    if not email or not isinstance(email, str):
        return False
    pattern = r'^[^\s@]+@[^\s@]+\.[^\s@]+$'
    return bool(re.match(pattern, email))


def validate_phone(phone):
    """Validate phone number format (10 digits)."""
    if not phone or not isinstance(phone, str):
        return False
    digits = re.sub(r'\D', '', phone)
    return len(digits) == 10


def validate_zip_code(zip_code):
    """Validate ZIP code (5 digits)."""
    if not zip_code or not isinstance(zip_code, str):
        return False
    return len(zip_code) == 5 and zip_code.isdigit()


def validate_card_number(card_number):
    """Validate credit card number using Luhn algorithm."""
    if not card_number or not isinstance(card_number, str):
        return False
    
    # Reject all zeros and test cards
    if card_number == "0000000000000000" or card_number == "1234567890123456":
        return False
    
    digits = [int(d) for d in card_number if d.isdigit()]
    
    if len(digits) < 13 or len(digits) > 19:
        return False
    
    total = 0
    for i, digit in enumerate(reversed(digits)):
        if i % 2 == 1:
            digit *= 2
            if digit > 9:
                digit -= 9
        total += digit
    
    return total % 10 == 0


def validate_card_expiry(expiry):
    """Validate card expiry date (MM/YY format, future date)."""
    if not expiry or len(expiry) != 5 or expiry[2] != '/':
        return False
    
    try:
        month, year = int(expiry[:2]), int(expiry[3:])
        
        if month < 1 or month > 12:
            return False
        
        # Assume current year is 2024, so year should be >= 24
        if year < 24:
            return False
        
        return True
    except (ValueError, TypeError):
        return False


def validate_cvc(cvc):
    """Validate CVC (3 or 4 digits)."""
    if not cvc or not isinstance(cvc, str):
        return False
    return len(cvc) in [3, 4] and cvc.isdigit()


def validate_password(password):
    """Validate password (minimum 8 characters with mixed case and numbers)."""
    if not password or not isinstance(password, str):
        return False
    
    if len(password) < 8:
        return False
    
    # Check for at least one uppercase, one lowercase, one digit
    has_upper = any(c.isupper() for c in password)
    has_lower = any(c.islower() for c in password)
    has_digit = any(c.isdigit() for c in password)
    
    return has_upper and has_lower and has_digit


def validate_checkout_form(form):
    """Validate complete checkout form."""
    errors = {}
    
    if not validate_email(form.get('email', '')):
        errors['email'] = 'Invalid email'
    
    if not validate_phone(form.get('phone', '')):
        errors['phone'] = 'Invalid phone'
    
    if not form.get('address'):
        errors['address'] = 'Address required'
    
    if not validate_zip_code(form.get('zip', '')):
        errors['zip'] = 'Invalid ZIP code'
    
    # Check for invalid test card
    card = form.get('card_number', '')
    if card == '0000000000000000':
        errors['card_number'] = 'Invalid card number'
    elif not validate_card_number(card):
        errors['card_number'] = 'Invalid card number'
    
    if not validate_card_expiry(form.get('card_expiry', '')):
        errors['card_expiry'] = 'Invalid expiry date'
    
    if not validate_cvc(form.get('card_cvc', '')):
        errors['card_cvc'] = 'Invalid CVC'
    
    return errors
