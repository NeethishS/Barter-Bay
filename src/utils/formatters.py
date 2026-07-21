"""Formatting utilities for display formatting."""
from datetime import datetime


def format_currency(amount):
    """Format amount as currency ($XX.XX)."""
    return f"${amount:,.2f}"


def format_date(date):
    """Format date as MM/DD/YYYY."""
    if isinstance(date, datetime):
        return date.strftime("%m/%d/%Y")
    return str(date)


def format_datetime(dt):
    """Format datetime as MM/DD/YYYY HH:MM."""
    if isinstance(dt, datetime):
        return dt.strftime("%m/%d/%Y %H:%M")
    return str(dt)


def format_phone(phone):
    """Format phone number as (555) 123-4567."""
    if not phone:
        return ""
    
    digits = ''.join(c for c in str(phone) if c.isdigit())
    
    if len(digits) == 10:
        return f"({digits[:3]}) {digits[3:6]}-{digits[6:]}"
    
    return phone


def format_card_number(card_number):
    """Format card number as XXXX-XXXX-XXXX-1234."""
    if not card_number:
        return ""
    
    card_str = str(card_number)
    if len(card_str) >= 4:
        return f"****-****-****-{card_str[-4:]}"
    
    return card_str


def format_card_expiry(month, year=None):
    """Format card expiry as MM/YY."""
    if year is None:
        return str(month)
    return f"{month}/{year}"


def format_percentage(value):
    """Format value as percentage (10%)."""
    if isinstance(value, float):
        if value == int(value):
            return f"{int(value)}%"
        return f"{value}%"
    return f"{value}%"


def truncate_text(text, length):
    """Truncate text to length with ellipsis."""
    if not text:
        return ""
    
    if len(text) > length:
        return text[:length] + "..."
    
    return text


def to_title_case(text):
    """Convert text to title case."""
    if not text:
        return ""
    
    return ' '.join(word.capitalize() for word in str(text).split())
