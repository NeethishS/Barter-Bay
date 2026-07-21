# Testing Guide - Barter Bay E-Commerce

## Running Tests

### Install Dependencies
```bash
pip install pytest pytest-cov pytest-playwright
playwright install chromium
```

### Run All Tests
```bash
# Runs unit, integration, and Playwright E2E tests
pytest
```

### Run with Coverage
```bash
# Run unit and integration tests with coverage (excludes E2E browser tests)
pytest --cov=src --cov-report=html -m "not e2e"
```


### Run Specific Test File
```bash
pytest tests/unit/test_calculations.py
```

### Run Tests with Verbose Output
```bash
pytest -v
```

## Test Structure

### Unit Tests
Located in `tests/unit/`
- `test_calculations.py` - Pricing calculations (12 tests)
- `test_validation.py` - Form validation (15 tests)
- `test_formatters.py` - Display formatting (12 tests)
- `test_cart_service.py` - Cart operations (10 tests)
- `test_product_service.py` - Product operations (14 tests)

### Integration Tests
Located in `tests/integration/`
- `test_cart_flow.py` - Complete cart workflows (5 tests)
- `test_checkout_flow.py` - Checkout workflows (6 tests)

### E2E Tests
Located in `tests/e2e/`
- `test_portfolio_ui.py` - Landing page load, projects navigation, theme toggle, and full navigation bar flow (4 tests using Playwright Python)

**Run E2E tests only:**
```bash
# Headless mode (default) — runs in background without a browser window
python -m pytest tests/e2e/ -m e2e

# Headed mode — opens a visible browser window (great for debugging)
python -m pytest tests/e2e/ -m e2e --headed

# Run a specific E2E test by name
python -m pytest tests/e2e/ -k "test_theme_toggle"

# Run E2E tests with verbose output
python -m pytest tests/e2e/ -m e2e -v

# Slow down each action for visual debugging (e.g., 1000ms delay)
python -m pytest tests/e2e/ -m e2e --headed --slowmo 1000
```


## Test Files Overview

### calculations_test.py (12 tests)
Tests for pricing calculations:
- `test_calculate_tax()` - 8% tax calculation
- `test_calculate_shipping()` - Shipping cost ($9.99, free at $100+)
- `test_calculate_order_total()` - Complete order total
- `test_apply_discount()` - Discount application
- Edge case handling

### validation_test.py (15 tests)
Tests for validation functions:
- `test_validate_email()` - Email format validation
- `test_validate_phone()` - Phone number validation
- `test_validate_card_number()` - Credit card (Luhn algorithm)
- `test_validate_card_expiry()` - Card expiry date
- `test_validate_cvc()` - 3-4 digit CVC
- `test_validate_checkout_form()` - Complete form validation

### formatters_test.py (12 tests)
Tests for formatting functions:
- `test_format_currency()` - Currency display
- `test_format_date()` - Date formatting
- `test_format_phone()` - Phone number display
- `test_format_card_number()` - Card number masking
- Text utilities

### Integration Tests
- `test_cart_flow.py` - Full cart operations with calculations
- `test_checkout_flow.py` - Complete checkout with validation

## Test Fixtures

Mock data in `tests/conftest.py`:
- `mock_product` - Single product
- `mock_products` - Product list
- `mock_cart` - Cart with items
- `mock_cart_empty` - Empty cart

## Writing New Tests

### Basic Test Pattern
```python
def test_something():
    # Arrange
    input_value = 100
    
    # Act
    result = calculate_tax(input_value)
    
    # Assert
    assert result == 8
```

### Test with Fixtures
```python
def test_add_to_cart(mock_product, mock_cart):
    # Use fixtures
    cart.add_item(mock_product, 1)
    assert len(cart.items) == 1
```

## Coverage

Run coverage and view report:
```bash
pytest --cov=src --cov-report=html
open htmlcov/index.html
```

Target: >80% code coverage

## Debugging

Add print statements:
```python
def test_example():
    result = some_function()
    print(f"Debug: {result}")
    assert result == expected
```

Run with output:
```bash
pytest -s
```

Set breakpoint (Python 3.7+):
```python
def test_example():
    breakpoint()  # Debugger will stop here
    result = some_function()
```

## CI/CD

Tests run automatically on GitHub:
```bash
git push origin main
# Tests run in CI/CD pipeline
```

## Best Practices

1. **Test behavior, not implementation**
2. **Use descriptive test names**
3. **Keep tests isolated and independent**
4. **Mock external dependencies**
5. **Test edge cases and error conditions**
6. **Maintain high code coverage (>80%)**

## Playwright Python E2E Setup

### Install Python Dependencies
```bash
pip install pytest pytest-cov pytest-playwright
```

### Install Playwright Browser Binaries
```bash
# Install Chromium only (recommended)
python -m playwright install chromium

# Or install all browsers (Chromium, Firefox, WebKit)
python -m playwright install
```

### Verify Playwright Installation
```bash
python -m playwright --version
```

## Troubleshooting

### Tests failing locally
```bash
pip install --upgrade pytest
pytest --cache-clear
```

### Playwright E2E tests fail to connect
Ensure the Vite dev server is running before tests, or let the `dev_server` fixture in `conftest.py` auto-start it:
```bash
# Start dev server manually (optional)
npm run dev

# Then in another terminal:
python -m pytest tests/e2e/ -m e2e
```

### Import errors
Ensure `src/` is in Python path:
```bash
export PYTHONPATH="${PYTHONPATH}:$(pwd)/src"
pytest
```

### Coverage not accurate
```bash
pytest --cov=src --cov-report=term-missing
```
